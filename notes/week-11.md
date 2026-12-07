---
title: Week 11 Notes
---

# Week 11 - Differential Equations and Complex Numbers (Part 2)

We introduce the complex exponential, use it to solve the spring/mass equation (with and without damping), classify the four damping behaviours, and apply the same method to a pendulum.

## The Complex Exponential

Two hints from last week:

- $\cos t$, $\sin t$, $e^{it}$ and $e^{-it}$ all solve $x'' = -x$.
- Complex multiplication adds angles, just as multiplying exponentials adds exponents.

Together these lead to **Euler's formula**:

$$
e^{i\theta} = \cos\theta + i\sin\theta
$$

$e^{i\theta}$ is the point on the unit circle at angle $\theta$, with real part $\cos\theta$ and imaginary part $\sin\theta$.

So polar form and **exponential form** are the same thing:

$$
r\angle\theta = re^{i\theta} \qquad (r = |z|,\ \theta = \arg z)
$$

### Examples

- $i = 1e^{i\pi/2}$
  - Check: $e^{i\pi/2} = \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} = 0 + i = i$ ✓
- $2 - 2i$
  - $|z| = \sqrt{2^2 + (-2)^2} = \sqrt{8}$
  - $\arg z = -\frac{\pi}{4}$ (or $\frac{7\pi}{4}$)
  - $z = \sqrt{8}\,e^{-i\pi/4}$
- $-7i = 7e^{-i\pi/2}$

### Multiplying three ways

$z_1 = i = e^{i\pi/2}$ and $z_2 = -1 = e^{i\pi}$:

| Method | $z_1 z_2$ |
|---|---|
| Direct | $(i)(-1) = -i$ |
| Polar | $(1\angle\frac{\pi}{2})(1\angle\pi) = 1\angle\frac{3\pi}{2}$ |
| Exponential | $e^{i\pi/2}\cdot e^{i\pi} = e^{i(\pi/2 + \pi)} = e^{i3\pi/2}$ |

All three give the same point, $-i$.

## Undamped Spring/Mass System

The spring/mass model applies to many real systems: car suspensions, sound insulation, and building dampers (e.g. the 730-tonne tuned mass damper in Taipei 101).

$$
mx'' = -kx
$$

**Method:** guess $x = e^{\lambda t}$, so

$$
x' = \lambda e^{\lambda t}, \qquad x'' = \lambda^2 e^{\lambda t}
$$

Substitute and divide by $e^{\lambda t}$ (never $0$):

$$
m\lambda^2 = -k
\quad\Rightarrow\quad
\lambda^2 = -\frac{k}{m}
\quad\Rightarrow\quad
\lambda = \pm i\sqrt{\frac{k}{m}}
$$

So the two solutions are

$$
x_1 = e^{i\sqrt{k/m}\,t}, \qquad x_2 = e^{-i\sqrt{k/m}\,t}
$$

Rewrite with Euler's formula, using that $\cos$ is even and $\sin$ is odd:

$$
\begin{aligned}
x_1(t) &= \cos\left(\sqrt{\tfrac{k}{m}}\,t\right) + i\sin\left(\sqrt{\tfrac{k}{m}}\,t\right) \\[6pt]
x_2(t) &= \cos\left(\sqrt{\tfrac{k}{m}}\,t\right) - i\sin\left(\sqrt{\tfrac{k}{m}}\,t\right)
\end{aligned}
$$

**Period:**

$$
T = \frac{2\pi}{\sqrt{k/m}} = 2\pi\sqrt{\frac{m}{k}}
$$

- Larger $m$ → longer period.
- Larger $k$ → shorter period.

## Real Solutions from Complex Forms

Position must be real, but $x_1$ and $x_2$ contain $i$.

**Fix:** if $x_1, x_2$ solve $mx'' + cx' + kx = 0$, then any **linear combination**

$$
x = z_1x_1 + z_2x_2
$$

also solves it. The constants $z_1, z_2$ may be complex.

- $z_1 = z_2 = 1$:

  $$
  x = 2\cos\left(\sqrt{k/m}\,t\right) \quad \text{(purely real)}
  $$

- $z_1 = i,\ z_2 = -i$: the $\cos$ terms cancel and $i^2 = -1$, giving

  $$
  x = -2\sin\left(\sqrt{k/m}\,t\right) \quad \text{(purely real)}
  $$

> If $e^{ibt}$ and $e^{-ibt}$ are (complex) solutions, then $\cos(bt)$ and $\sin(bt)$ are (real) solutions.

## Damped Example 1: Light Damping

$$
mx'' + cx' + kx = 0 \quad\text{with } m = 1,\ k = 25,\ c = 6
$$

Substituting $x = e^{\lambda t}$ and factoring out $e^{\lambda t}$ gives the **characteristic equation**:

$$
\lambda^2 + 6\lambda + 25 = 0
$$

$$
\lambda = \frac{-6 \pm \sqrt{36 - 100}}{2} = -3 \pm \frac{\sqrt{-64}}{2} = -3 \pm 4i
$$

So the complex solutions are

$$
x_1 = e^{(-3+4i)t} = e^{-3t}e^{4it}, \qquad x_2 = e^{-3t}e^{-4it}
$$

The $e^{-3t}$ factor is real. Combining the $e^{\pm 4it}$ parts as above gives two real solutions:

$$
x_A = e^{-3t}\cos(4t), \qquad x_B = e^{-3t}\sin(4t)
$$

**Sketch:** oscillations that stay between the envelope curves $\pm e^{-3t}$ and decay to $0$.

- $x_A$ starts at $1$.
- $x_B$ starts at $0$.

### Initial conditions

$x(0) = 4$ and $x'(0) = 0$ mean: lift the mass to $x = 4$, hold it still, and let go.

General solution:

$$
x = Ae^{-3t}\cos(4t) + Be^{-3t}\sin(4t)
$$

**Step 1:** use $x(0) = 4$.

$$
4 = A\cdot 1 + B\cdot 0 \quad\Rightarrow\quad A = 4
$$

**Step 2:** differentiate.

$$
\begin{aligned}
x'(t) &= A\left[-3e^{-3t}\cos 4t - 4e^{-3t}\sin 4t\right] \\
&\quad + B\left[-3e^{-3t}\sin 4t + 4e^{-3t}\cos 4t\right]
\end{aligned}
$$

**Step 3:** use $x'(0) = 0$.

$$
0 = -3A + 4B = -12 + 4B \quad\Rightarrow\quad B = 3
$$

**Answer:**

$$
x(t) = 4e^{-3t}\cos(4t) + 3e^{-3t}\sin(4t)
$$

## Damped Example 2: Heavy Damping

Same system with $c = 15$:

$$
\lambda^2 + 15\lambda + 25 = 0
$$

$$
\lambda = \frac{-15 \pm \sqrt{125}}{2} \approx -7.5 \pm 5.6 = -13.1,\ -1.9
$$

Both roots are real, so

$$
x_1 = e^{-13.1t}, \qquad x_2 = e^{-1.9t}
$$

- No $\sin/\cos$, so no oscillation.
- Both decay to $0$; $x_1$ decays much faster.

As damping grows from zero to too heavy to oscillate, the **mathematical form** of the solution changes.

## Patterns of Behaviour

For $mx'' + cx' + kx = 0$, the guess $x = e^{\lambda t}$ gives

$$
\lambda = \frac{-c \pm \sqrt{c^2 - 4km}}{2m}
$$

| Damping | $c^2 - 4km$ | $\lambda$ | Solutions | Behaviour |
|---|---|---|---|---|
| None ($c = 0$) | negative | $\pm i\sqrt{k/m}$ | $\cos\left(\sqrt{k/m}\,t\right)$, $\sin\left(\sqrt{k/m}\,t\right)$ | Oscillates, constant amplitude |
| Light ($c^2 < 4km$) | negative | $-a \pm bi$ | $e^{-at}\cos(bt)$, $e^{-at}\sin(bt)$ | Damped oscillation |
| Critical ($c^2 = 4km$) | $0$ | $-\lambda_1$ (repeated) | $e^{-\lambda_1 t}$, $te^{-\lambda_1 t}$ | No oscillation; crosses $0$ at most once |
| Heavy ($c^2 > 4km$) | positive | $-\lambda_1,\ -\lambda_2$ (real) | $e^{-\lambda_1 t}$, $e^{-\lambda_2 t}$ | Overdamped: decays, no oscillation |

### Demonstration ($m = 1$, $k = 25$)

Critical damping when $c^2 = 4(25)(1) = 100$, so $c = 10$.

- **Below critical** ($c < 10$): $e^{-at}\cos(bt)$, $e^{-at}\sin(bt)$.
- **Above critical** ($c > 10$): two decaying exponentials $e^{-\lambda_1 t}$, $e^{-\lambda_2 t}$.

As $c$ increases:

- The **graph** changes gradually, even near critical damping.
- The **mathematical form** changes abruptly at $c = 10$.

## Application: Pendulum

A mass $m$ on a rod of length $L$, at angle $\theta$ from vertical. Gravity's component along the swing is $mg\sin\theta$.

Newton's second law for rotation:

$$
(\text{moment of inertia})(\text{angular acceleration}) = \sum \text{torques}
$$

$$
(mL^2)\theta'' = -mgL\sin\theta
\quad\Rightarrow\quad
\theta'' + \frac{g}{L}\sin\theta = 0
$$

This is **nonlinear**. Use the small-angle approximation $\sin\theta \approx \theta$:

$$
\theta'' + \frac{g}{L}\theta = 0
$$

> Only valid when $\theta$ is small (about $10$–$15^\circ$ or less).

This has the same form as $x'' + \frac{k}{m}x = 0$. With $\theta = e^{\lambda t}$:

$$
\lambda^2 = -\frac{g}{L} \quad\Rightarrow\quad \lambda = \pm i\sqrt{\frac{g}{L}}
$$

The real solutions give

$$
\theta(t) = c_1\cos\left(\sqrt{\tfrac{g}{L}}\,t\right) + c_2\sin\left(\sqrt{\tfrac{g}{L}}\,t\right)
$$

**Period:**

$$
T = \frac{2\pi}{\sqrt{g/L}} = 2\pi\sqrt{\frac{L}{g}}\ \text{s}
$$