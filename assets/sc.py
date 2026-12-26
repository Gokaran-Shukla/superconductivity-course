"""sc: the small superconductivity library used by the course (NumPy only, SI units unless stated).

Every function is short on purpose: read it, change it, and check it against the module that derives it.
"""
import numpy as np

# ---------------------------------------------------------------- constants (exact SI values where defined)
E = 1.602176634e-19            # elementary charge, C
H = 6.62607015e-34             # Planck constant, J s
HBAR = H / (2 * np.pi)
KB = 1.380649e-23              # Boltzmann constant, J/K
ME = 9.1093837015e-31          # electron mass, kg
MU0 = 4e-7 * np.pi             # vacuum permeability, T m/A (exact to 10 digits)
MUB = 9.2740100783e-24         # Bohr magneton, J/T
PHI0 = H / (2 * E)             # flux quantum h/2e, Wb
EULER = 0.5772156649015329

# ---------------------------------------------------------------- materials: typical low-temperature values
# Tc in K, Bc (thermodynamic) and Bc2 in T, lambda and xi in nm, gap = 2 Delta / kB Tc.  Published values scatter by 10-20 %.
MATERIALS = {
    "Al":     dict(Tc=1.18, Bc=0.0105, lam=50, xi=1600, gap=3.4, type=1),
    "In":     dict(Tc=3.41, Bc=0.0282, lam=64, xi=440, gap=3.6, type=1),
    "Sn":     dict(Tc=3.72, Bc=0.0305, lam=51, xi=230, gap=3.5, type=1),
    "Hg":     dict(Tc=4.15, Bc=0.0411, lam=40, xi=150, gap=4.6, type=1),
    "Pb":     dict(Tc=7.19, Bc=0.0803, lam=39, xi=83, gap=4.4, type=1),
    "Nb":     dict(Tc=9.25, Bc=0.199, Bc2=0.40, lam=39, xi=38, gap=3.8, type=2),
    "NbTi":   dict(Tc=9.5, Bc2=14.0, lam=300, xi=4.8, gap=3.8, type=2),
    "Nb3Sn":  dict(Tc=18.0, Bc2=28.0, lam=80, xi=3.4, gap=4.4, type=2),
    "MgB2":   dict(Tc=39.0, Bc2=16.0, lam=140, xi=5.0, gap=4.2, type=2),
    "YBCO":   dict(Tc=92.0, Bc2=120.0, lam=150, xi=1.6, gap=5.0, type=2),
}


# ---------------------------------------------------------------- phenomenology
def london_depth(n, m=ME):
    """London penetration depth for an electron density n (m^-3)."""
    return np.sqrt(m / (MU0 * n * E**2))


def two_fluid(t):
    """lambda(T)/lambda(0) of the two-fluid model, t = T/Tc < 1."""
    return 1 / np.sqrt(1 - np.asarray(t, float) ** 4)


def bc_parabola(t):
    """Bc(T)/Bc(0), the parabolic law."""
    return 1 - np.asarray(t, float) ** 2


# ---------------------------------------------------------------- Ginzburg-Landau
def fields(lam, xi):
    """(Bc, Bc1, Bc2) in tesla from the two lengths in metres.  Bc1 uses ln(kappa) + 0.5, good for kappa >> 1."""
    k = lam / xi
    bc = PHI0 / (2 * np.sqrt(2) * np.pi * lam * xi)
    bc2 = PHI0 / (2 * np.pi * xi**2)
    bc1 = PHI0 / (4 * np.pi * lam**2) * (np.log(k) + 0.5) if k > 1 / np.sqrt(2) else np.nan
    return bc, bc1, bc2


def bessel_k0(x):
    """Modified Bessel function K0 by its integral (no SciPy needed)."""
    x = np.atleast_1d(np.asarray(x, float))
    u = np.linspace(0, 12, 6001)
    f = np.exp(-x[:, None] * np.cosh(u))
    r = _trap(f, u)
    return r if r.size > 1 else float(r[0])


def _trap(f, x):
    return np.sum((f[..., 1:] + f[..., :-1]) * np.diff(x) / 2, axis=-1)


# ---------------------------------------------------------------- BCS (energies in units of kB*Tc unless stated)
GAP0 = np.pi * np.exp(-EULER)      # Delta(0) / kB Tc = 1.7639


def _gap_rhs(t, d):
    # ln(T/Tc) = 2 pi T sum_n [ 1/sqrt(w_n^2 + d^2) - 1/w_n ]   (Matsubara form, converges fast)
    w = np.pi * t * (2 * np.arange(4000) + 1)
    s = np.sum(1 / np.sqrt(w**2 + d**2) - 1 / w)
    tail = -d**2 / 2 / (2 * np.pi * t) / (2 * (np.pi * t * 2 * 4000) ** 2) * 1.0   # Euler-Maclaurin estimate
    return 2 * np.pi * t * (s + tail) - np.log(t)


def gap(t):
    """Weak-coupling BCS gap Delta(T)/(kB Tc) at t = T/Tc."""
    if t >= 1:
        return 0.0
    if t < 0.02:
        return GAP0
    lo, hi = 0.0, 2.0
    for _ in range(60):
        mid = (lo + hi) / 2
        if _gap_rhs(t, mid) > 0:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def gap_ratio(t):
    """Delta(T)/Delta(0)."""
    return gap(t) / GAP0


def dos(e, delta, gamma=0.0):
    """Superconducting density of states over the normal one (Dynes broadening gamma)."""
    z = np.asarray(e, float) - 1j * gamma + 0j
    if gamma == 0:
        e = np.abs(np.asarray(e, float))
        out = np.zeros_like(e)
        m = e > delta
        out[m] = e[m] / np.sqrt(e[m] ** 2 - delta**2)
        return out
    return np.abs(np.real(z / np.sqrt(z**2 - delta**2)))


def fermi(e, kT):
    return 0.5 * (1 - np.tanh(np.asarray(e, float) / (2 * kT)))


# ---------------------------------------------------------------- strong coupling
def allen_dynes(lam, mustar, wlog):
    """McMillan formula with the Allen-Dynes prefactor; Tc in the units of wlog."""
    d = lam - mustar * (1 + 0.62 * lam)
    return 0.0 if d <= 0 else wlog / 1.2 * np.exp(-1.04 * (1 + lam) / d)
