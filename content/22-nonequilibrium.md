---
title: "Nonequilibrium Superconductivity"
part: Part V · Microscopic Theory
focus: ★★☆ Important
time: 6 h
summary: Superconductors disturbed by injection, light, microwaves and heat. The two kinds of imbalance; quasiparticle recombination and the phonon trap; charge imbalance and the resistance near a contact; enhancement of superconductivity by microwaves; phase-slip centres; hot spots and thermal runaway; time-dependent Ginzburg–Landau theory; and detectors that live from nonequilibrium. Project - the Rothwarf–Taylor equations and the pulse of a photon detector.
tag: What happens in the nanoseconds after a superconductor is hit by light or injected electrons.
first: 1,2,5
---

So far the electrons always had one temperature. Inject a current of quasiparticles, shine light or change a current quickly, and for some time they don't. The relaxation is slow enough to be used: the most sensitive light detectors ever built are superconductors out of balance.

:::start
plain: Throw a stone into a pond and waves run for a while before the water is calm. In a superconductor the stone is a photon, and the waves are broken pairs. How long they last decides how good a detector can be.
can: tell energy imbalance from charge imbalance
can: write rate equations for quasiparticles and phonons
can: explain how a superconducting detector sees one photon
words: nonequilibrium superconductivity, quasiparticle recombination, phonon bottleneck, charge imbalance, phase-slip centre, hot spot, time-dependent Ginzburg–Landau, single-photon detector
:::

## 22.1 Two ways to be out of balance

A quasiparticle has an energy and an effective charge $q_k=u_k^2-v_k^2=\xi_k/E_k$. So two different things can deviate from equilibrium:

- **Energy mode.** Equal numbers of electron-like and hole-like quasiparticles are added. The gap changes, as if the electrons had a different temperature $T^*$. Light and phonons do this.
- **Charge mode.** More electron-like than hole-like ones are present. The total charge is kept neutral by the condensate, whose chemical potential then differs from that of the quasiparticles by a measurable voltage. Injection of electrons through a tunnel barrier does this.

They relax at different speeds. Energy relaxes through phonons. Charge imbalance needs, in addition, processes that turn an electron into a hole. Near $\Tc$ its lifetime is

$$\tau_{Q^*}\approx\frac{4}{\pi}\frac{\kB T}{\Delta(T)}\,\tau_E ,$$

which diverges as the gap closes.

:::quiz single
A normal current enters a superconductor at an interface near $\Tc$. What is measured inside the superconductor close to the contact?
- [ ] Nothing, the resistance is zero from the first atom on
- [x] A small voltage over the charge-imbalance length $\Lambda_{Q^*}=\sqrt{D\tau_{Q^*}}$
- [ ] A voltage equal to $2\Delta/e$
- [ ] A magnetic field
> The normal current needs this length to turn into supercurrent. It can be tens of micrometres near $\Tc$ and shows up as extra resistance of the contact.
:::

:::quiz single
Light creates equal numbers of electron-like and hole-like excitations. Which quantity changes?
- [ ] Nothing
- [ ] Only the pair chemical potential
- [x] The size of the gap
- [ ] The charge of the electron
> That is the energy mode. Charge imbalance needs an unequal number of the two kinds.
:::

## 22.2 Recombination and the phonon trap

Two quasiparticles meet, form a pair and emit a phonon with at least $2\Delta$. The rate is proportional to the *square* of their density $n$. But the phonon can break another pair before it leaves the film. The bookkeeping is due to Rothwarf and Taylor (1967):

$$\frac{\mathrm dn}{\mathrm dt}=I+\beta N-Rn^2,\qquad\frac{\mathrm dN}{\mathrm dt}=\frac{Rn^2}{2}-\frac{\beta N}{2}-\frac{N-N_T}{\tau_\gamma}.$$

$N$ is the density of phonons above $2\Delta$, $\beta$ their pair-breaking rate, $\tau_\gamma$ their escape time. If escape is slow, phonons and quasiparticles pass the energy back and forth, and the decay is stretched: the **phonon bottleneck**. The effective recombination time is longer by the factor $1+\frac{\beta\tau_\gamma}2$.

At low temperature $n$ should be exponentially small, and a single quasiparticle should live for seconds. In real aluminium there are always about 0.01 to 1 per cubic micrometre too many, produced by stray radiation, cosmic rays and radioactivity. They limit the lifetime of superconducting qubits (module 25).

:::exercise Thermal quasiparticles
The density in equilibrium at low temperature is $n=2N_0\sqrt{2\pi\kB T\Delta}\;\ee^{-\Delta/\kB T}$, where $N_0$ counts states per spin. Write `n_qp(T, delta_meV, N0)` with `N0` in states/(eV µm³), returning the number per µm³.

```python starter
import numpy as np
from sc import KB, E

def n_qp(T, delta_meV, N0=1.72e10):
    kT = KB * T / E                       # eV
    d = delta_meV * 1e-3
    return N0 * kT * np.exp(-2 * d / kT)
```

```python solution
import numpy as np
from sc import KB, E

def n_qp(T, delta_meV, N0=1.72e10):
    kT = KB * T / E                       # eV
    d = delta_meV * 1e-3
    return 2 * N0 * np.sqrt(2 * np.pi * kT * d) * np.exp(-d / kT)
```

```python tests
import numpy as np
check(n_qp(0.05, 0.18) < 1e-10, "aluminium at 50 mK: practically none")
check(1 < n_qp(0.1, 0.18) * 1e3 < 100, "at 100 mK: a few thousandths per cubic micrometre")
r = n_qp(0.2, 0.18) / n_qp(0.1, 0.18)
check_close(np.log(r), 0.18e-3 * 1.602176634e-19 / 1.380649e-23 * 5 + 0.5 * np.log(2), "the exponential law", tol=1e-6)
```

**Line by line.**

- The exponent contains $\Delta$, not $2\Delta$, although pairs are broken in twos: the law of mass action takes the square root.
- The measured excess of 0.01 to 1 per µm³ corresponds to the equilibrium value at about 110 to 150 mK, however cold the refrigerator is.
:::

:::quiz single
Quasiparticle density is doubled. By what factor does the recombination rate per volume grow?
- [ ] 2
- [ ] It stays the same
- [x] 4
- [ ] 8
> Two must meet, so the rate goes as $n^2$.
:::

## 22.3 Making superconductivity stronger

Surprisingly, microwaves can *raise* the gap, the critical current and even $\Tc$ slightly. G. M. Eliashberg explained the effect in 1970: radiation with $\hbar\omega<2\Delta$ breaks no pairs but lifts existing quasiparticles from the gap edge, where they do the most damage, to higher energies. The states near the edge become free for pairing. In aluminium strips the critical temperature rises by a few per cent.

Stronger effects were reported with intense mid-infrared pulses. In K₃C₆₀ and in some cuprates the optical response for some picoseconds looks like that of a superconductor at temperatures far above $\Tc$. Whether these states superconduct in the full sense is being tested.

## 22.4 Phase-slip centres

A long thin wire above its critical current doesn't turn normal all at once. The voltage rises in *steps*. At each step one more **phase-slip centre** appears: a point where the order parameter vanishes periodically and the phase jumps by $2\pi$, at the Josephson frequency $2eV/h$. Around it, over the length $\Lambda_{Q^*}$, quasiparticles carry the current with normal resistance. So each centre adds the same differential resistance $2\Lambda_{Q^*}\rho/A$. This connects phase (module 10) and charge imbalance in one experiment (Skocpol, Beasley, Tinkham 1974).

## 22.5 Heat and detectors

Dissipation in a resistive spot heats it, and a **hot spot** grows if the heating beats the cooling. The result is hysteresis: a low retrapping current. The balance length is $\eta=\sqrt{\kappa_{\rm th}d/\alpha_c}$, with the heat transfer coefficient $\alpha_c$.

Detectors use nonequilibrium in different ways:

| Device | Signal |
|---|---|
| Transition-edge sensor | film held in the middle of its transition: a small $\Delta T$ gives a large $\Delta R$ |
| Kinetic-inductance detector (MKID) | broken pairs raise $L_k$ and shift a resonance |
| Nanowire single-photon detector (SNSPD) | one photon makes a hot spot that blocks a strip near its $J_c$: a voltage pulse |
| Tunnel-junction detector | counts the quasiparticles made by an X-ray photon |

An SNSPD of NbN or WSi detects single infrared photons with more than 90 % efficiency and a timing error of some 10 ps or less.

:::quiz multi
Which statements about a nanowire single-photon detector are right?
- [x] The wire is biased just below its critical current
- [x] The photon energy is much larger than $2\Delta$
- [ ] It works by the Meissner effect
- [x] After a click it needs time $L_k/R$ for the current to come back
> The kinetic inductance of a long meander is large (hundreds of nanohenries), and with a 50 Ω line the recovery takes some 10 ns. Shorter or parallel wires are faster.
:::

## 22.6 Equations of motion

For slow processes near $\Tc$ one uses **time-dependent Ginzburg–Landau theory**:

$$\frac{\pi\hbar}{8\kB\Tc}\left(\frac{\partial}{\partial t}+\frac{2ie\Phi_e}\hbar\right)\psi=-\frac{\delta F}{\delta\psi^*},\qquad\text{relaxation time }\ \tau_{GL}=\frac{\pi\hbar}{8\kB(\Tc-T)}.$$

Strictly it holds only for gapless superconductors, where quasiparticles follow at once. With care it describes vortex motion, phase slips and fluctuations very well. For general cases one needs kinetic equations (Usadel or Boltzmann type) for the distribution functions of the energy and the charge mode.

:::exercise Relaxation of a uniform order parameter
In scaled units the uniform equation is $\dot f=f-f^3$. Write `relax(f0, t, steps)` with the fourth-order Runge–Kutta method.

```python starter
def relax(f0, t, steps=1000):
    f, h = f0, t / steps
    for _ in range(steps):
        f += h * f
    return f
```

```python solution
def relax(f0, t, steps=1000):
    rhs = lambda f: f - f**3
    f, h = f0, t / steps
    for _ in range(steps):
        k1 = rhs(f); k2 = rhs(f + h * k1 / 2); k3 = rhs(f + h * k2 / 2); k4 = rhs(f + h * k3)
        f += h * (k1 + 2 * k2 + 2 * k3 + k4) / 6
    return f
```

```python tests
import numpy as np
exact = lambda f0, t: 1 / np.sqrt(1 + (1 / f0**2 - 1) * np.exp(-2 * t))
check_close(relax(0.01, 5), exact(0.01, 5), "growth from a small seed", tol=1e-9)
check_close(relax(1.5, 2), exact(1.5, 2), "decay from above", tol=1e-8)
check(relax(0.0, 10) == 0, "zero stays zero: a seed is needed")
```

**Line by line.**

- Small deviations from 1 decay as $\ee^{-2t}$, small seeds grow as $\ee^{t}$.
- The exact solution follows by separating variables in $f^2$.
- After a sudden cooling every region grows its own seed with a random phase, and where they meet vortices remain. This is the Kibble–Zurek mechanism, studied as a model of the early universe.
:::

## This module on one page

- Energy mode changes the gap, charge mode shifts the chemical potential.
- Rothwarf–Taylor: recombination goes as $n^2$, and trapped phonons slow it.
- Microwaves below $2\Delta$ can strengthen superconductivity.
- Phase-slip centres make voltage steps.
- Photon detectors turn broken pairs into heat, inductance or pulses.

| Common mistake | Better |
|---|---|
| "At 20 mK there are no quasiparticles" | There are always excess ones |
| Using time-dependent GL far below $\Tc$ without comment | Say that it is a model there |

## Challenge questions

**1.** Why is the decay of a large quasiparticle density not exponential?

:::answer
With fast phonon escape $\dot n=-Rn^2$, so $n(t)=\frac{n_0}{1+Rn_0t}$: a power law, because each one needs a partner. Near the thermal density $n_T$ the deviation decays exponentially with the rate $2Rn_T$. At low temperature $n_T$ is tiny, so the last quasiparticles live very long.
:::

**2.** A photon of 1550 nm is absorbed in NbN ($\Delta=2.6$ meV). How many quasiparticles does it make?

:::answer
Energy $0.80$ eV. About 57 % (typical value) ends up in quasiparticles of energy $\Delta$, the rest in phonons: $N\approx0.57\times0.8/0.0026\approx175$. They're spread within picoseconds over a spot of some tens of nanometres, enough to block a 100 nm strip.
:::

## Plan your project: the pulse of a photon detector

Solve the Rothwarf–Taylor equations after a flash that breaks pairs. Show the bottleneck by varying the escape time. Then feed $n(t)$ into a kinetic-inductance detector and find the signal decay.

**Plan before you code.** Scale densities by the thermal $n_T$ and time by $1/Rn_T$. In equilibrium $\beta N_T=Rn_T^2$. Integrate with Runge–Kutta and small steps.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

def simulate(n0, beta, tau, t_end, steps=40000):
    """n, N in units of n_T; time in units of 1/(R n_T). beta: pair breaking rate, tau: phonon escape time."""
    NT = 1 / beta                                     # balance: beta N_T = n_T^2 = 1
    def rhs(y):
        n, N = y
        return np.array([beta * N - n**2, n**2 / 2 - beta * N / 2 - (N - NT) / tau])
    y, h, out = np.array([n0, NT]), t_end / steps, []
    for k in range(steps):
        out.append(y.copy())
        k1 = rhs(y); k2 = rhs(y + h*k1/2); k3 = rhs(y + h*k2/2); k4 = rhs(y + h*k3)
        y = y + h * (k1 + 2*k2 + 2*k3 + k4) / 6
    return np.arange(steps) * h, np.array(out)

print("small signal: decay time against phonon escape (theory: (1 + beta tau/2) / 2)")
for bt in (0.01, 1.0, 4.0, 20.0):
    beta = 50.0
    t, y = simulate(1.01, beta, bt / beta, 6 * (1 + bt / 2))
    d = y[:, 0] - 1
    i, j = np.argmax(d < 0.006), np.argmax(d < 0.002)
    print(f"  beta tau = {bt:5.2f}   fitted {(t[j]-t[i])/np.log(d[i]/d[j]):7.3f}   theory {(1+bt/2)/2:7.3f}")

print("strong flash (100 n_T), fast escape: n(t) against n0/(1 + n0 t)")
t, y = simulate(100.0, 200.0, 0.01 / 200, 0.2)
for x in (0.01, 0.05, 0.1):
    i = np.argmin(abs(t - x))
    print(f"  t = {x:4.2f}   n = {y[i,0]:7.3f}   power law {100/(1+100*x):7.3f}")

# kinetic-inductance detector: relative change of the resonance is proportional to n - 1
t, y = simulate(5.0, 50.0, 4 / 50, 20)
s = (y[:, 0] - 1) / (y[0, 0] - 1)
print("signal falls to 1/e after", round(t[np.argmax(s < np.exp(-1))], 2), "and from there by another e after",
      round(t[np.argmax(s < np.exp(-2))] - t[np.argmax(s < np.exp(-1))], 2))
```

The program prints:

```text
small signal: decay time against phonon escape (theory: (1 + beta tau/2) / 2)
  beta tau =  0.01   fitted   0.502   theory   0.502
  beta tau =  1.00   fitted   0.755   theory   0.750
  beta tau =  4.00   fitted   1.552   theory   1.500
  beta tau = 20.00   fitted   5.857   theory   5.500
strong flash (100 n_T), fast escape: n(t) against n0/(1 + n0 t)
  t = 0.01   n =  50.131   power law  50.000
  t = 0.05   n =  16.756   power law  16.667
  t = 0.10   n =   9.169   power law   9.091
signal falls to 1/e after 0.7 and from there by another e after 1.11
```

**Line by line.**

- With this scaling the thermal state is $n=1$, $\beta N=1$.
- For a small signal and fast escape the decay time is $\frac12$ in these units, because the rate is $2Rn_T$. A slow escape stretches it by $1+\beta\tau/2$, as the theory says.
- The strong flash follows the power law of challenge 1 at first, and later deviates when $n$ approaches 1.
- The detector signal is not a single exponential: the first drop is faster. Pulse shapes therefore depend on photon energy, which careful experiments include in the calibration.
:::

**Going further.** Add a constant injection $I$ and find the steady excess. How does it grow with $I$? (Square root at large $I$.)

## The research frontier

Qubit groups have found that cosmic rays and environmental radioactivity cause bursts of quasiparticles that spread as phonons through the whole chip and disturb all qubits at once. Phonon traps, gap engineering and even deep underground laboratories are used against them. The same sensitivity is being turned into detectors for light dark matter.

**Read next.** Module 23: two superconductors with a weak contact.

## Ten books, one chapter

:::merge
all: Quasiparticles need time to relax, energy and charge at different rates, and a rate picture explains most experiments.
tinkham 11:22.1,22.2,22.3,22.4,22.5,22.6 | closes his book with this topic, to which his own group contributed much. It is the main source for this module.
ketterson 35:22.1,22.2; 21:22.6; 49:22.6; 52:22.1 | gives the formal theory in short chapters.
fossheim 11:22.5 | describes detectors.
poole 14:22.3 | adds spectroscopic and photoinduced effects.
differ: The symbol for the imbalance (Q, Q*) and its definition. Tinkham's Q* counts the effective charge, older papers the difference in population of the two branches.
:::

**Further reading on this topic**

:::books
tinkham | Chapter 11 | The clearest introduction
ketterson | Chapters 21, 35 and 49 | More formal
:::
