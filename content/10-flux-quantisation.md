---
title: "Flux Quantisation"
part: Part III · Ginzburg–Landau Theory
focus: ★★★ Core
time: 6 h
summary: The macroscopic wave function and its most direct proof. The phase around a ring; the fluxoid and the flux quantum; the experiments of 1961 and the charge 2e; thin rings and the Little–Parks effect; persistent currents and why they don't decay; phase slips; the condensate as a coherent state; and the relation between phase and voltage. Project - a ring that chooses its state, and the Little–Parks oscillation of the critical temperature.
tag: The magnetic flux through a superconducting ring can only take values that are whole multiples of h/2e.
first: 1,2,3,5
---

The order parameter is a single complex function over the whole sample, even if the sample is a kilometre of wire. That has a consequence visible to a magnetometer: the flux through a superconducting ring is quantised. The measured size of the quantum also told the world, in 1961, that the carriers have the charge $2e$.

:::start
plain: Walk around a ring while watching a clock hand that shows the phase of the superconducting wave. When you are back at the start, the hand must point where it did before. It can have turned zero times, once, twice, but not one and a half times.
can: derive the flux quantum from the single-valued phase
can: tell flux from fluxoid
can: explain why persistent currents are stable
words: flux quantum, fluxoid, single-valued, Little–Parks effect, phase slip, persistent current, coherent state, gauge invariance
:::

## 10.1 The phase around a ring

From module 8 the current is $\mathbf J=\frac{q|\psi|^2}{m^*}(\hbar\nabla\theta-q\mathbf A)$. Integrate $\hbar\nabla\theta$ around a closed path in the superconductor. The wave function must return to itself, so the phase can change only by $2\pi n$:

$$n\,\frac{h}{|q|}=\Phi+\mu_0\lambda^2\oint\mathbf J\cdot\mathrm d\mathbf l ,\qquad n=0,\pm1,\pm2,\dots$$

(with signs chosen for $q=-2e$ and current direction). The right side is F. London's **fluxoid**: the flux through the path plus a term from the current. If the ring is thicker than a few $\lambda$, choose a path deep inside where $J=0$. Then the **flux** itself is quantised:

$$\Phi=n\Phi_0,\qquad\boxed{\;\Phi_0=\frac h{2e}=2.0678\times10^{-15}\ \mathrm{Wb}\;}$$

It is a small quantity. The Earth's field sends about 24 000 quanta through one square millimetre. For a tube 10 µm across, one quantum corresponds to a field of 26 µT.

:::quiz single
In a ring thinner than $\lambda$, what is quantised?
- [ ] The flux
- [ ] The current
- [x] The fluxoid, flux plus the current term
- [ ] Nothing
> With current everywhere in the ring there is no path with $J=0$. The flux can take any value, and the current adjusts to make the fluxoid a whole number of quanta.
:::

## 10.2 The experiments

In 1961 Deaver and Fairbank in Stanford, and Doll and Näbauer in Munich, cooled tiny superconducting tubes (10 µm across) in a weak field, switched the field off and measured the trapped flux. It came in steps. London had predicted $h/e$. The steps were **half** as big. The charge in the formula is $2e$: electrons go in pairs, exactly as BCS theory, then four years old, says.

The quantity is so well defined that it is part of the electrical standards. Since 2019 $h$ and $e$ are exact by definition, and so is $\Phi_0$.

:::exercise Trapped flux in a tube
A thick-walled tube with inner radius `r` is cooled in the field `B` and settles in the nearest whole number of flux quanta. Write `trapped(B, r)` returning `(n, B_after)`, the number of quanta and the field left in the hole when the outer field is off.

```python starter
import numpy as np
H, E = 6.62607015e-34, 1.602176634e-19

def trapped(B, r):
    phi0 = H / E
    n = int(B * np.pi * r**2 / phi0)
    return n, B
```

```python solution
import numpy as np
H, E = 6.62607015e-34, 1.602176634e-19

def trapped(B, r):
    phi0 = H / (2 * E)
    area = np.pi * r**2
    n = int(np.round(B * area / phi0))
    return n, n * phi0 / area
```

```python tests
import numpy as np
n, b = trapped(10e-6, 5e-6)
check(n == 0 and b == 0, "10 uT is less than half a quantum in a 10 um tube: nothing is trapped")
n, b = trapped(20e-6, 5e-6)
check(n == 1, "20 uT traps one quantum"); check_close(b * 1e6, 26.33, "which means 26.3 uT in the hole", tol=0.01)
check(trapped(50e-6, 1e-3)[0] == 75963, "a 2 mm hole in the Earth's field: 76 000 quanta")
check(trapped(-20e-6, 5e-6)[0] == -1, "the sign follows the field")
```

**Line by line.**

- `np.round` picks the nearest integer, the state with the smallest current. `int()` alone would always round towards zero.
- The Munich and Stanford results are the staircase that this function describes, averaged over samples.
:::

:::quiz single
The flux steps in the 1961 experiments were $h/2e$. What was shown?
- [x] That the carriers of the supercurrent have charge $2e$
- [ ] That flux is always quantised in free space
- [ ] That electrons have half a charge
- [ ] That the ring had two turns
> The flux quantum is $h$ divided by the charge of the carriers.
:::

## 10.3 The Little–Parks effect

Take a thin-walled tube and stay close to $\Tc$. When the flux isn't a whole multiple of $\Phi_0$, a current must flow, with velocity

$$v_s=\frac{\hbar}{m^*r}\left(n-\frac{\Phi}{\Phi_0}\right).$$

Its kinetic energy $\frac12m^*v_s^2$ weakens superconductivity and lowers the critical temperature by

$$\frac{\Delta\Tc}{\Tc}=-\frac{\xi(0)^2}{r^2}\left(n-\frac\Phi{\Phi_0}\right)^2 ,\qquad n=\text{nearest integer}.$$

So $\Tc$ oscillates with the field, with period $\Phi_0$. W. Little and R. Parks saw the oscillation in 1962 as a wiggle in the resistance. The state jumps from one $n$ to the next at half-integer flux.

:::widget littleparks
:::

In some unconventional superconductors the pattern is *shifted* by half a period: the maximum of $\Tc$ is at $\Phi_0/2$. That is a sign that the order parameter changes sign around the ring (module 29).

:::quiz multi
In a Little–Parks experiment on a conventional superconductor,
- [x] $\Tc$ is largest when the flux is a whole number of quanta
- [x] a smaller tube gives a larger oscillation
- [ ] the period in *field* doesn't depend on the radius
- [x] the ring changes its fluxoid number at half-integer flux
> The period in flux is always $\Phi_0$, so in field it is $\Phi_0/\pi r^2$. The amplitude goes as $\xi(0)^2/r^2$.
:::

## 10.4 Why the current lasts

A ring with $n\ne0$ and no outside field carries a current and has more energy than the state $n=0$. Why doesn't it fall down?

Because $n$ is a whole number. A normal current decays by many tiny steps, one electron after another. To change $n$ by one, the phase has to be undone by $2\pi$ along the ring, and that needs a place where $\psi$ goes to **zero** for a moment: a **phase slip**. In a thick wire that would mean destroying superconductivity across the whole section, or passing a vortex through it. The energy barrier is thousands of times $\kB T$ or more, and the waiting time exceeds the age of the universe.

In very thin wires, narrower than $\xi$, phase slips do happen by heat close to $\Tc$, and by quantum tunnelling at low temperature. The wire then has a small resistance (module 25).

:::quiz single
What must happen for a persistent current in a thick ring to drop by one quantum?
- [ ] The ring must be heated above room temperature
- [x] The order parameter must vanish somewhere for a moment
- [ ] All pairs must break
- [ ] One electron must be scattered
> The phase can lose $2\pi$ only where $\psi=0$. In thick wires that is so costly that it never happens by heat.
:::

## 10.5 Phase and voltage

The phase also turns in time. With the chemical potential $\mu$ of the pairs,

$$\hbar\frac{\partial\theta}{\partial t}=-2\mu .$$

Between two points with a voltage $V$ the phase difference grows at the rate

$$\frac{\mathrm d\varphi}{\mathrm dt}=\frac{2eV}{\hbar}.$$

In a steady supercurrent the phase difference is constant, so $V=0$. That is the deepest form of the statement "zero resistance". And a voltage always means that the phase runs, by a vortex crossing or in a Josephson junction (module 23). One phase slip per second corresponds to $\Phi_0$ per second, or $2\times10^{-15}$ V.

:::quiz single
A nanovolt appears across a superconducting wire. How often does the phase slip by $2\pi$?
- [ ] About once per second
- [ ] About 500 times per second
- [x] About 500 000 times per second
- [ ] Never
> $V/\Phi_0=10^{-9}/2.07\times10^{-15}=4.8\times10^5$ per second.
:::

## 10.6 A state with a definite phase

How can billions of pairs have *one* phase? In quantum mechanics the number $N$ of particles and the phase $\theta$ are like position and momentum: $\Delta N\,\Delta\theta\gtrsim1$. A state with a sharp phase has an uncertain number of pairs. Such **coherent states** were known from laser light. The BCS ground state is one of them for electron pairs (module 17).

For a large piece the uncertainty $\Delta N\sim\sqrt N$ is a tiny fraction of $N$, so both are well defined for practical purposes. For a tiny island with a few free electrons they are not, and the competition of $N$ and $\theta$ is the physics of superconducting qubits (module 25). The rigid common phase also is what is "broken" in the phase transition: above $\Tc$ all phases are equivalent, and below the system picks one.

## This module on one page

- $\oint\hbar\nabla\theta\cdot\mathrm d\mathbf l=2\pi\hbar n$. The fluxoid is $n\Phi_0$. In thick rings the flux is.
- $\Phi_0=h/2e$ shows that the carriers are pairs.
- Thin rings: $\Tc$ oscillates with period $\Phi_0$ (Little–Parks).
- Persistent currents last because $n$ can change only by a phase slip.
- $\dot\varphi=2eV/\hbar$: a voltage makes the phase run.

| Common mistake | Better |
|---|---|
| "The flux is always quantised" | The fluxoid is. The flux only in thick rings |
| "Any applied field is a multiple of $\Phi_0$" | The ring's own current adds what is missing |
| $\Phi_0=h/e$ | $h/2e$ in superconductors. $h/e$ appears for single electrons in normal rings |

## Challenge questions

**1.** A ring is cooled at exactly half a flux quantum. What happens?

:::answer
The states $n=0$ and $n=1$ have equal energy, with equal and opposite currents. A ring picks one at random in each cooling. If a weak spot allows tunnelling between the two, the ring can be in a superposition of clockwise and anticlockwise currents. This is a flux qubit.
:::

**2.** Where does the energy of the magnetic field in a persistent ring come from when the outer field is switched off?

:::answer
From the source of the outer field. While that field is lowered, the induced voltage around the ring accelerates the pairs. The power supply of the magnet gets back less energy than it would without the ring.
:::

## Plan your project: a ring that chooses

A thin ring has radius $r$, inductance $L$, and the kinetic inductance $L_k$ of its superfluid. Its energy with fluxoid number $n$ at external flux $\Phi_e$ is $E_n=(n\Phi_0-\Phi_e)^2/2(L+L_k)$. Compute current and trapped flux when the ring always takes the lowest state, compare it with a ring that can only change at a critical current (hysteresis), and compute the Little–Parks curve.

**Plan before you code.** Sweep $\Phi_e$ up and down. In the hysteretic ring $n$ stays as long as $|I|=|n\Phi_0-\Phi_e|/(L+L_k)<I_c$. When it is exceeded, change $n$ by one step.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
from sc import PHI0

L, Lk = 20e-12, 60e-12                       # H: geometric and kinetic inductance
Ltot = L + Lk

def lowest(phi):                             # fluxoid number of the ground state
    return np.round(phi)

print("flux/Phi0   n   current (uA)   flux in the hole/Phi0")
for p in (0.0, 0.3, 0.49, 0.51, 1.0, 1.4):
    n = lowest(p)
    I = (n - p) * PHI0 / Ltot
    print(f"{p:7.2f}  {n:3.0f}   {I*1e6:9.2f}   {p + L*I/PHI0:12.3f}")

def sweep(Ic, path):                         # change n only when the current limit is passed
    n, out = 0, []
    for p in path:
        while abs(n - p) * PHI0 / Ltot > Ic:
            n += int(np.sign(p - n))
        out.append(n)
    return np.array(out)

up = np.linspace(0, 5, 5001); path = np.concatenate([up, up[::-1]])
for Ic in (13.0e-6, 40e-6, 100e-6):
    n = sweep(Ic, path)
    loop = np.mean(n[5001:][::-1] - n[:5001])
    print(f"Ic = {Ic*1e6:5.0f} uA: first jump at {up[np.argmax(n[:5001] > 0)]:.2f} Phi0, "
          f"left at zero flux: n = {n[-1]}, mean opening of the loop {loop:.2f} quanta")

r, xi0 = 0.7e-6, 0.1e-6                      # a tube, radius 700 nm, xi(0) = 100 nm
print(f"Little-Parks: field period {PHI0/(np.pi*r**2)*1e3:.2f} mT, depth {(xi0/r)**2/4*100:.2f} % of Tc")
```

The program prints:

```text
flux/Phi0   n   current (uA)   flux in the hole/Phi0
   0.00    0        0.00          0.000
   0.30    0       -7.75          0.225
   0.49    0      -12.67          0.367
   0.51    1       12.67          0.632
   1.00    1        0.00          1.000
   1.40    1      -10.34          1.300
Ic =    13 uA: first jump at 0.50 Phi0, left at zero flux: n = 0, mean opening of the loop 0.00 quanta
Ic =    40 uA: first jump at 1.55 Phi0, left at zero flux: n = 1, mean opening of the loop 1.57 quanta
Ic =   100 uA: first jump at 3.87 Phi0, left at zero flux: n = 2, mean opening of the loop 1.75 quanta
Little-Parks: field period 1.34 mT, depth 0.51 % of Tc
```

**Line by line.**

- In the ground state the current is a sawtooth between $\pm\Phi_0/2L_{tot}$, and the sign flips at half-integer flux.
- The flux in the hole isn't quantised, since the ring is thin: with $L_k>L$ it follows the outer flux closely.
- `sweep` keeps the old $n$ as long as the current stays below its limit. A larger $I_c$ means more history. After the sweep the ring holds trapped quanta.
- The critical current here is the barrier of section 10.4 in a simple form. In real rings the jump comes a little before the limit, by a thermally activated phase slip.
:::

**Going further.** Add a random waiting time for the jumps with rate $\Gamma=\Gamma_0\ee^{-\Delta F/\kB T}$ and measure how the loop closes on warming.

## The research frontier

In 2021 and later, rings and wires that carry flux in units of $h/4e$ or $h/6e$ were reported in kagome metals such as CsV₃Sb₅. If confirmed as a bulk effect, that would mean condensates of four or six electrons rather than two. Other explanations, based on the geometry of the rings and several competing states, are being tested.

**Read next.** Module 11: one flux quantum on its own, inside a type II superconductor.

## Ten books, one chapter

:::merge
all: One wave function for the whole sample makes the fluxoid a multiple of h/2e.
tinkham 1:10.1; 4:10.1,10.3 | explains the fluxoid and gives the Little–Parks experiment in detail.
rose 11:10.1,10.2,10.4 | develops electron-pair waves from scratch.
mangin 9:10.1,10.2,10.5 | puts coherence and the flux quantum in one chapter.
annett 5:10.6; 4:10.1 | has a chapter on coherent states that no other introduction offers.
combescot 5:10.1,10.2; 6:10.3 | derives it from gauge invariance, with Little–Parks as further reading.
ketterson 7:10.1,10.4 | treats quantised circulation and vortices together.
degennes 6:10.1,10.3 | solves the thin cylinder.
schrieffer 8:10.1 | shows how the pair wave function leads to 2e.
poole 6:10.1 | gives a short derivation.
fossheim 4:10.6; 6:10.1 | discusses the broken symmetry carefully.
differ: Signs. With q = −2e the current and the pair velocity are opposite. Some books use a positive charge to avoid it.
:::

**Further reading on this topic**

:::books
annett | Chapter 5 | Coherent states from the laser to the superconductor
rose | Chapter 11 | The pair wave in simple terms
tinkham | Chapter 4 | Fluxoid and Little–Parks
:::
