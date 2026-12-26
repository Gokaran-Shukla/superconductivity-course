---
title: "The Josephson Effects"
part: Part VI · Josephson Physics and Devices
focus: ★★★ Core
time: 8 h
summary: Supercurrent through a weak link. Josephson's two relations and a simple derivation; the size of the critical current (Ambegaokar–Baratoff); kinds of junctions, from tunnel barriers to microbridges, SNS and π junctions; the energy of a junction; the resistively and capacitively shunted model; hysteresis and switching; Shapiro steps and the volt; and noise. Project - simulate the RCSJ model with microwaves and find the Shapiro steps.
tag: Two superconductors separated by a thin barrier share a current that depends on the difference of their phases.
first: 1,2,4,6
---

In 1962 Brian Josephson, a 22-year-old student in Cambridge, calculated what happens when pairs tunnel. He found a current without a voltage, and an oscillating current with one. Older colleagues, John Bardeen among them, were sceptical. Nine months later both effects had been seen. Today they define the volt.

:::start
plain: Two pendulum clocks on the same shelf feel each other's swing. Two superconductors with a thin gap between them feel each other's phase. If the phases differ, a current flows, with no battery at all.
can: derive and use both Josephson relations
can: predict the current–voltage curve of a junction
can: explain why a frequency can measure a voltage
words: Josephson junction, Josephson current, critical current, RCSJ model, plasma frequency, Stewart–McCumber parameter, Shapiro steps, pi junction
:::

## 23.1 Two relations

Let $\varphi$ be the difference of the phases across a weak link (with the vector-potential term included). Then

$$\boxed{\;I=I_c\sin\varphi\;}\qquad\boxed{\;\frac{\mathrm d\varphi}{\mathrm dt}=\frac{2eV}{\hbar}=\frac{2\pi V}{\Phi_0}\;}$$

**The first** (dc effect): a constant phase difference carries a current without voltage, up to $I_c$. **The second** (ac effect): a constant voltage makes the phase run, and the current oscillates with

$$f=\frac{2eV}h=483.5978\ \mathrm{GHz}\ \text{per mV}.$$

Feynman's derivation takes two lines: $i\hbar\dot\psi_1=\mu_1\psi_1+K\psi_2$ and $i\hbar\dot\psi_2=\mu_2\psi_2+K\psi_1$ with $\mu_1-\mu_2=2eV$. Insert $\psi_j=\sqrt{n_j}\,\ee^{i\theta_j}$ and separate real and imaginary parts. The second relation is exact and general. It contains only $h$ and $e$. The first is the simplest form of a periodic function, $I(\varphi)=I(\varphi+2\pi)$, valid for weak tunnelling.

:::quiz single
A junction has a constant voltage of 1 µV. What does the supercurrent do?
- [ ] It is constant and equal to $I_c$
- [ ] It is zero at every moment
- [x] It oscillates at about 484 MHz with zero average
- [ ] It oscillates at 50 Hz
> 483.6 MHz per µV. The dc current in this state is carried by quasiparticles, plus corrections when the voltage isn't perfectly constant.
:::

## 23.2 How large is the critical current?

For a tunnel junction between equal superconductors with normal resistance $R_n$, Ambegaokar and Baratoff found

$$I_cR_n=\frac{\pi\Delta(T)}{2e}\tanh\frac{\Delta(T)}{2\kB T}.$$

At $T=0$ the product is $\frac\pi4$ of the voltage $2\Delta/e$: 2.2 mV for niobium, 0.28 mV for aluminium. It doesn't depend on area or thickness of the barrier. That is surprising: pairs tunnel *as easily* as single electrons, because the two electrons go coherently, not as two independent rare events.

:::exercise Design a junction
Write `junction(area_um2, Jc, delta_meV)` for `Jc` in A/cm², returning `(Ic, Rn, EJ)`: critical current in A, normal resistance from $I_cR_n=\pi\Delta/2e$ and Josephson energy $E_J=\Phi_0I_c/2\pi$ in kelvin.

```python starter
import numpy as np
from sc import PHI0, KB

def junction(area_um2, Jc, delta_meV):
    Ic = Jc * area_um2
    Rn = 2 * delta_meV * 1e-3 / Ic
    return Ic, Rn, PHI0 * Ic
```

```python solution
import numpy as np
from sc import PHI0, KB

def junction(area_um2, Jc, delta_meV):
    Ic = Jc * 1e4 * area_um2 * 1e-12          # A/cm^2 -> A/m^2, um^2 -> m^2
    Rn = np.pi * delta_meV * 1e-3 / 2 / Ic
    EJ = PHI0 * Ic / (2 * np.pi) / KB
    return Ic, Rn, EJ
```

```python tests
Ic, Rn, EJ = junction(1.0, 1000, 1.4)
check_close(Ic * 1e6, 10, "1 um^2 at 1 kA/cm^2: 10 uA"); check_close(Rn, 219.9, "Rn in ohm", tol=0.1)
check_close(EJ, 238.4, "EJ in kelvin", tol=0.2)
check_close(junction(0.04, 100, 0.18)[2], 0.954, "a qubit junction: about 1 K", tol=2e-3)
```

**Line by line.**

- $1\ \mathrm{kA/cm^2}=10^7\ \mathrm{A/m^2}=10\ \mu\mathrm A/\mu\mathrm m^2$, a unit worth remembering.
- $E_J$ compared with $\kB T$ decides whether heat can disturb the phase: 238 K against 4 K is safe.
- For qubits one wants small junctions with $E_J/h$ of 10 to 20 GHz (module 25).
:::

:::quiz single
The area of a tunnel junction is doubled. What happens to $I_cR_n$?
- [ ] It becomes four times larger
- [ ] It halves
- [ ] It doubles
- [x] It stays the same
> $I_c$ doubles and $R_n$ halves. The product depends only on the gap and temperature.
:::

## 23.3 Kinds of weak links

| Junction | Barrier | Use |
|---|---|---|
| SIS | 1 to 2 nm of oxide | standard for electronics, mixers, qubits |
| SNS | normal metal, up to micrometres | high $I_c$, no hysteresis, voltage standard |
| Microbridge (ScS) | constriction of size $\xi$ | easy to make, fast |
| Grain boundary | in cuprate films | SQUIDs at 77 K |
| SFS | ferromagnet of a few nm | π junction |
| Semiconductor or graphene | gate-tunable | "gatemon" qubits |

In short, clean contacts the relation isn't a sine. With transmission $\tau$ the Andreev levels of module 21 give $I(\varphi)=\frac{e\Delta}{2\hbar}\frac{\tau\sin\varphi}{\sqrt{1-\tau\sin^2(\varphi/2)}}$ per channel at $T=0$.

In a **π junction** $I_c$ is negative: the ground state has $\varphi=\pi$. A loop with one π junction carries a spontaneous current in its ground state. It arises with ferromagnets, whose exchange field turns the sign of the pair amplitude, and at corners of d-wave crystals.

## 23.4 The energy of a junction

The work to change the phase is $\int IV\,\mathrm dt=\int I_c\sin\varphi\,\frac{\hbar}{2e}\mathrm d\varphi$, so the junction stores

$$E(\varphi)=E_J(1-\cos\varphi),\qquad E_J=\frac{\hbar I_c}{2e}=\frac{\Phi_0I_c}{2\pi}.$$

For small changes it's an inductor with $L_J=\frac{\Phi_0}{2\pi I_c\cos\varphi}$, and unlike a coil it's **nonlinear** without being lossy. Nothing else in electronics has this property at low temperature. It is what makes superconducting qubits and amplifiers possible.

:::quiz single
What makes a Josephson junction special as a circuit element?
- [ ] It amplifies on its own
- [ ] It stores charge better than a capacitor
- [ ] It has the lowest resistance
- [x] It is an inductor whose value depends on the current, without loss
> Nonlinearity without dissipation is what gives a qubit unequal level spacing.
:::

## 23.5 The RCSJ model

A real junction also has a capacitance $C$ and a resistance $R$ (quasiparticles or a shunt). Add the three currents:

$$I=I_c\sin\varphi+\frac{V}{R}+C\frac{\mathrm dV}{\mathrm dt},\qquad V=\frac{\hbar}{2e}\dot\varphi .$$

This is the motion of a **ball on a tilted washboard** $U=-E_J\cos\varphi-\frac{\hbar I}{2e}\varphi$, with mass $\propto C$ and friction $\propto1/R$. In units of $\tau=\frac{\hbar}{2eI_cR}$:

$$\beta_c\ddot\varphi+\dot\varphi+\sin\varphi=i,\qquad\beta_c=\frac{2eI_cR^2C}{\hbar}=(\omega_pRC)^2 .$$

- $\beta_c\ll1$, **overdamped**: the ball stops at once when the tilt allows. $V=R\sqrt{I^2-I_c^2}$, no hysteresis.
- $\beta_c\gg1$, **underdamped**: once it runs, inertia carries it over the bumps. The junction jumps to a voltage at $I_c$ and returns to zero only at a much lower current, about $\frac{4I_c}{\pi\sqrt{\beta_c}}$.

At rest the ball can oscillate in a well with the **plasma frequency** $\omega_p=\sqrt{2eI_c/\hbar C}$. Heat or quantum tunnelling may kick it out early, so the switching current is a random number below $I_c$. Observing the quantum case in the 1980s showed that a macroscopic variable obeys quantum mechanics, and it earned John Clarke, Michel Devoret and John Martinis the Nobel Prize in Physics for 2025.

:::widget rcsj
:::

:::quiz multi
A junction with $\beta_c=100$ is swept in current at low temperature. Which statements are right?
- [x] It shows hysteresis
- [x] A shunt resistor with a tenth of $R$ would remove the hysteresis
- [ ] It returns to zero voltage at $I_c$
- [x] Its switching current varies a little from sweep to sweep
> $\beta_c\propto R^2$, so a tenth of $R$ gives $\beta_c=1$, the border. This is how SQUID and digital-logic junctions are made well behaved.
:::

## 23.6 Shapiro steps and the volt

Shine microwaves with frequency $f$ on the junction. The phase can lock to the drive and advance exactly $2\pi n$ per period. Then

$$V_n=n\,\frac{hf}{2e}=n\,\Phi_0f ,$$

and the voltage stays constant over a range of current: a **step**. S. Shapiro saw them in 1963. For a voltage-driven junction the height of step $n$ goes as $I_c|J_n(2eV_{\rm ac}/hf)|$, with a Bessel function.

The relation is independent of the material to parts in $10^{19}$ in comparisons of different junctions. National laboratories put 100 000 or more junctions in series to make 10 V from a frequency near 70 GHz. Since 2019, with fixed $h$ and $e$, this *realises* the volt in the SI.

:::exercise Which step is which?
Write `steps(f_GHz, n_junctions, V)` returning the whole step number per junction `n` that comes closest to the total voltage `V`, and the exact voltage of this step.

```python starter
H, E = 6.62607015e-34, 1.602176634e-19

def steps(f_GHz, n_junctions, V):
    v1 = H * f_GHz * 1e9 / E
    n = int(V / v1)
    return n, n * v1
```

```python solution
H, E = 6.62607015e-34, 1.602176634e-19

def steps(f_GHz, n_junctions, V):
    v1 = H * f_GHz * 1e9 / (2 * E) * n_junctions
    n = round(V / v1)
    return n, n * v1
```

```python tests
n, v = steps(10, 1, 41e-6)
check(n == 2, "at 10 GHz the steps are 20.7 uV apart"); check_close(v * 1e6, 41.3567, "voltage of step 2", tol=1e-3)
n, v = steps(70, 69000, 10.0)
check(n == 1, "10 V from the first step of 69 000 junctions"); check_close(v, 9.987, "nearly 10 V; the frequency is then tuned", tol=1e-3)
```

**Line by line.**

- The charge is $2e$. With $e$ the steps would be twice as far apart: the experiment again proves pairs.
- Fractional steps, or missing odd ones, are looked for as signs of unusual junctions, for example topological ones with a $4\pi$ period.
:::

## This module on one page

- $I=I_c\sin\varphi$, $\dot\varphi=2eV/\hbar$, 483.6 GHz per mV.
- $I_cR_n=\pi\Delta/2e$ at $T=0$.
- Energy $E_J(1-\cos\varphi)$: a nonlinear, lossless inductor.
- RCSJ: $\beta_c$ decides between a single-valued and a hysteretic curve.
- Shapiro steps at $n\,hf/2e$ realise the volt.

| Common mistake | Better |
|---|---|
| "$I_c$ falls as the square of the tunnel probability" | It goes with the first power |
| "The ac effect needs an alternating voltage" | A *constant* voltage makes an alternating current |

## Challenge questions

**1.** Derive $V=R\sqrt{I^2-I_c^2}$.

:::answer
$\dot\varphi=\frac{2eR}\hbar(I-I_c\sin\varphi)$. Time for one turn: $T=\frac{\hbar}{2eR}\int_0^{2\pi}\frac{\mathrm d\varphi}{I-I_c\sin\varphi}=\frac{\hbar}{2eR}\frac{2\pi}{\sqrt{I^2-I_c^2}}$. The average voltage is $\frac\hbar{2e}\frac{2\pi}T=R\sqrt{I^2-I_c^2}$.
:::

**2.** Why isn't there a Josephson current between a superconductor and a normal metal?

:::answer
The normal metal has no fixed phase. The average of $\sin\varphi$ over a random phase vanishes. A small excess current from fluctuating pairs exists near the transition temperature of the second metal.
:::

## Plan your project: Shapiro steps from the RCSJ model

Simulate a junction with $\beta_c=0.2$ driven by $i=i_{dc}+i_{ac}\sin\Omega t$. Record the average voltage against $i_{dc}$, find the plateaus, and measure how the zeroth and the first step depend on $i_{ac}$.

**Plan before you code.** Many currents can run at once with NumPy arrays. Use Runge–Kutta, throw away the start, and average over whole periods. In reduced units the steps are at $v=n\Omega$.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

def average_voltage(idc, iac, Omega, beta=0.2, periods=120, skip=40, per=200):
    idc = np.asarray(idc, float)
    ph, u, dt = np.zeros_like(idc), np.zeros_like(idc), 2 * np.pi / Omega / per
    rhs = lambda ph, u, t: (u, (idc + iac * np.sin(Omega * t) - np.sin(ph) - u) / beta)
    start, t = None, 0.0
    for k in range(periods * per):
        if k == skip * per:
            start = ph.copy()
        a1, b1 = rhs(ph, u, t)
        a2, b2 = rhs(ph + dt/2*a1, u + dt/2*b1, t + dt/2)
        a3, b3 = rhs(ph + dt/2*a2, u + dt/2*b2, t + dt/2)
        a4, b4 = rhs(ph + dt*a3, u + dt*b3, t + dt)
        ph, u, t = ph + dt/6*(a1+2*a2+2*a3+a4), u + dt/6*(b1+2*b2+2*b3+b4), t + dt
    return (ph - start) / ((periods - skip) * 2 * np.pi / Omega)

Omega = 0.8
i = np.linspace(0, 2.4, 121)
v = average_voltage(i, 0.0, Omega)
k = [60, 80, 110]
print("no microwaves:  i =", i[k], " v =", np.round(v[k], 3), " sqrt(i^2-1) =", np.round(np.sqrt(i[k]**2 - 1), 3))

v = average_voltage(i, 1.0, Omega)
print("with microwaves (i_ac = 1):")
for n in range(4):
    on = np.abs(v / Omega - n) < 2e-3
    print(f"  step {n}: v = {n*Omega:.1f}   from i = {i[on].min():.2f} to {i[on].max():.2f}" if on.any() else f"  step {n}: not resolved")

print(" i_ac   width of step 0   width of step 1")
fine = np.linspace(-0.02, 2.4, 243)
for iac in (0.0, 0.5, 1.0, 1.5, 2.0, 2.5):
    q = average_voltage(fine, iac, Omega) / Omega
    w = [(np.abs(q - n) < 2e-3).sum() * (fine[1] - fine[0]) for n in (0, 1)]
    print(f"{iac:5.1f}   {2*w[0]:12.2f}   {w[1]:14.2f}")
```

The program prints:

```text
no microwaves:  i = [1.2 1.6 2.2]  v = [0.677 1.272 1.996]  sqrt(i^2-1) = [0.663 1.249 1.96 ]
with microwaves (i_ac = 1):
  step 0: v = 0.0   from i = 0.00 to 0.68
  step 1: v = 0.8   from i = 0.80 to 1.46
  step 2: v = 1.6   from i = 1.76 to 2.02
  step 3: not resolved
 i_ac   width of step 0   width of step 1
  0.0           2.06             0.00
  0.5           1.88             0.37
  1.0           1.44             0.68
  1.5           0.92             0.90
  2.0           0.36             0.95
  2.5           0.30             0.73
```

**Line by line.**

- All values of $i_{dc}$ are integrated at once as an array.
- Without microwaves the result follows $\sqrt{i^2-1}$ closely, since $\beta_c$ is small.
- With microwaves, flat steps appear at whole multiples of $\Omega$. Inside a step the current changes and the voltage doesn't.
- The width of step 0 (counted for both current directions) shrinks as $i_{ac}$ grows, and step 1 grows from zero, as the Bessel functions $|J_0|$ and $|J_1|$ suggest. For a current-driven junction the agreement is only qualitative.
- The counting uses a grid of 0.01, so widths have an error of that order.
:::

**Going further.** Replace $\sin\varphi$ by $\sin\varphi+0.5\sin(\varphi/2)$ and see what happens to the odd steps.

## The research frontier

Junctions that carry more current in one direction than in the other, without a magnetic field, were reported from 2022 on (field-free Josephson diodes). Junctions made of twisted cuprate flakes are used to test whether two d-wave layers at 45° create a state that breaks time-reversal symmetry.

**Read next.** Module 24: junctions in magnetic fields, and interferometers.

## Ten books, one chapter

:::merge
all: Two relations, one energy, and the washboard picture explain nearly all junction behaviour.
tinkham 1:23.1; 6:23.1,23.2,23.3,23.4,23.5,23.6 | gives the standard treatment, including Shapiro steps and SNS links.
mangin 10:23.1,23.4,23.5,23.6 | derives everything in small steps, with the RSJ model in detail.
annett 5:23.1 | presents the effects as interference of coherent states.
ketterson 15:23.1,23.5; 30:23.2 | treats phenomenology and microscopic theory separately.
combescot 5:23.1,23.2 | derives the effects from gauge invariance.
fossheim 5:23.1,23.3,23.5 | covers weak links in general.
poole 13:23.1,23.5 | places them next to quasiparticle tunnelling.
rose 11:23.1 | explains weakly coupled superconductors with vector diagrams.
differ: The sign conventions for φ, V and the charge. The physics fixes only relative signs. The frequency 483.6 GHz/mV is the same in all of them.
:::

**Further reading on this topic**

:::books
tinkham | Chapter 6 | The standard text
gross | Chapters 1 to 3 | Longer derivations
:::
