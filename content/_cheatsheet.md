# Cheat sheet

SI units. $t=T/\Tc$. $\Phi_0=h/2e=2.0678\times10^{-15}$ Wb.

## Type I and electrodynamics

| | |
|---|---|
| London equations | $\partial_t\mathbf J=\mathbf E/\mu_0\lambda^2$, $\nabla\times\mathbf J=-\mathbf B/\mu_0\lambda^2$ |
| Penetration depth | $\lambda_L=\sqrt{m/\mu_0n_se^2}$, two fluids: $\lambda=\lambda_0/\sqrt{1-t^4}$ |
| Coherence length | $\xi_0=\hbar v_F/\pi\Delta_0$, $1/\xi=1/\xi_0+1/\ell$ |
| Condensation energy | $\Bc^2/2\mu_0$, $\Bc(T)\approx\Bc(0)(1-t^2)$ |
| Entropy, latent heat | $s_n-s_s=-\frac{\Bc}{\mu_0}\Bc'$, $q=T(s_n-s_s)$ |
| Rutgers | $\Delta c/\Tc=(\mathrm d\Bc/\mathrm dT)^2/\mu_0$ |
| Shape | field at the equator $B_a/(1-N)$. Sphere 1/3, cylinder across the field 1/2 |
| Intermediate state | from $(1-N)\Bc$ to $\Bc$, $-\mu_0M=(\Bc-B_a)/N$ |
| Silsbee | $I_c=2\pi a\Bc/\mu_0$ |
| Thin film, parallel field | $\sqrt{24}\,\Bc\lambda/d$ |
| Depairing current | $0.544\,\Bc/\mu_0\lambda$ |

## Ginzburg–Landau and type II

| | |
|---|---|
| Border | $\kappa=\lambda/\xi=1/\sqrt2$ |
| Fields | $\Bc=\frac{\Phi_0}{2\sqrt2\pi\lambda\xi}$, $\Bctwo=\frac{\Phi_0}{2\pi\xi^2}=\sqrt2\kappa\Bc$, $\Bcone=\frac{\Phi_0}{4\pi\lambda^2}(\ln\kappa+0.5)$, $B_{\rm c3}=1.695\Bctwo$ |
| Healing | $f=\tanh(x/\sqrt2\xi)$ |
| Vortex | $B(r)=\frac{\Phi_0}{2\pi\lambda^2}K_0(r/\lambda)$ |
| Lattice | $a=1.075\sqrt{\Phi_0/B}$, $\beta_A=1.1596$ |
| Near $\Bctwo$ | $-\mu_0M=(\Bctwo-B)/[(2\kappa^2-1)\beta_A]$ |
| Limits | orbital $0.69\,\Tc\lvert\Bctwo'\rvert$, spin $1.86\ \mathrm{T/K}\cdot\Tc$ |
| Critical state | $\lvert\mathrm dB/\mathrm dx\rvert=\mu_0J_c$, $J_c=\Delta M/[a(1-a/3b)]$ |
| Flux flow | $\mathbf E=\mathbf B\times\mathbf v$, $\rho_{\rm ff}=\rho_nB/\Bctwo$ |
| Pearl length | $2\lambda^2/d$ |

## BCS and beyond

| | |
|---|---|
| Excitations | $E=\sqrt{\xi^2+\Delta^2}$, $N_s/N_0=E/\sqrt{E^2-\Delta^2}$ |
| Gap, $\Tc$ | $\Delta_0=2\hbar\omega_D\ee^{-1/N(0)V}$, $\kB\Tc=1.134\,\hbar\omega_D\ee^{-1/N(0)V}$ |
| Universal | $2\Delta_0/\kB\Tc=3.53$, $\Delta c/\gamma\Tc=1.43$, $\Delta\approx1.74\Delta_0\sqrt{1-t}$ |
| Allen–Dynes | $\Tc=\frac{\omega_{\log}}{1.2}\exp\left[-\frac{1.04(1+\lambda)}{\lambda-\mu^*(1+0.62\lambda)}\right]$ |
| Proximity | $\xi_N=\sqrt{\hbar D/2\pi\kB T}$ |
| Magnetic impurities | $\ln\frac{\Tc}{T_{c0}}=\Psi(\frac12)-\Psi(\frac12+\rho)$ |

## Phase, junctions, fluctuations

| | |
|---|---|
| Josephson | $I=I_c\sin\varphi$, $\dot\varphi=2eV/\hbar$, 483.6 GHz/mV |
| Size of $I_c$ | $I_cR_n=\frac{\pi\Delta}{2e}\tanh\frac{\Delta}{2\kB T}$ |
| Energy | $E_J=\Phi_0I_c/2\pi$, $\beta_c=2eI_cR^2C/\hbar$ |
| Patterns | junction $\left\lvert\frac{\sin\pi\Phi/\Phi_0}{\pi\Phi/\Phi_0}\right\rvert$, SQUID $2I_c\lvert\cos\pi\Phi/\Phi_0\rvert$ |
| Transmon | $hf\approx\sqrt{8E_JE_C}-E_C$ |
| Film above $\Tc$ | $\sigma'd=\frac{e^2}{16\hbar}\frac{\Tc}{T-\Tc}$ |
| BKT | $\kB T_{BKT}=\frac\pi2J_s$ |
