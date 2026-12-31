### Solve a quadratic equation
**Topic:** Algebra | **Difficulty:** Easy

Solve for $x$:
$$x^2 - 5x + 6 = 0$$

---

### Derivative of a product
**Topic:** Calculus | **Difficulty:** Medium

Compute $f'(x)$ for:
$$f(x) = x^2 \sin x$$

---

### Gaussian integral
**Topic:** Calculus | **Difficulty:** Easy

Prove that:
$$\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}$$

---

### Formatting Test Block

Inline $E = mc^2$ and display:
$$\int_{0}^{1} x^2\,dx = \frac{1}{3}, \quad \sum_{k=1}^{n} k = \frac{n(n+1)}{2}, \quad \lim_{x \to 0} \frac{\sin x}{x} = 1$$

Matrix and aligned:
$$\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \quad \begin{aligned} a &= b + c \\ &= d \end{aligned}$$

Cases and Greek ($\alpha, \beta, \Omega$):
$$\begin{cases} x & \text{if } x > 0 \\ 0 & \text{otherwise} \end{cases}$$

| Col A | Col B |
| :--- | :--- |
| 1 | 2 |

```js
const answer = 42;
```

> **Note:** This is a callout blockquote.

---

### Substitution — $\int x\sqrt{x^2 + 1}\,dx$
**Topic:** Calculus (u-substitution, integral) | **Difficulty:** Medium

Evaluate the indefinite integral:
$$\int x\sqrt{x^2 + 1}\,dx$$

**Hint:** Try $u = x^2 + 1$.

---

### Exercise 1: Inequalities and the floor function
**Topic:** Absolute values, square roots, and floor function | **Difficulty:** Medium

1. Prove the following inequalities:
   - **(a)** $|x| + |y| \leq |x + y| + |x - y|$ for all $x, y \in \mathbb{R}$.
   - **(b)** $\sqrt{x + y} \leq \sqrt{x} + \sqrt{y}$ for all $x, y \in \mathbb{R}^+$.
   - **(c)** $|\sqrt{x} - \sqrt{y}| \leq \sqrt{|x - y|}$ for all $x, y \in \mathbb{R}^+$.

2. Let $[x]$ denote the integer part (floor) of $x$. Show for all $x, y \in \mathbb{R}$ that:
   - **(a)** $x \leq y \implies [x] \leq [y]$;
   - **(b)** $[x] + [y] \leq [x + y] \leq [x] + [y] + 1$.

---

### Exercise 2: Rationality, radicals, sums, and products
**Topic:** Rational and irrational numbers; radicals; binomial coefficients; products | **Difficulty:** Medium

1. Show that:
   - **(a)** the sum of a rational number and an irrational number is irrational;
   - **(b)** $\sqrt{2} \notin \mathbb{Q}$;
   - **(c)** $0.336433643364\cdots \in \mathbb{Q}$.

2. For $a \in [1, +\infty[$, simplify:
   $$x = \sqrt{a + 2\sqrt{a - 1}} + \sqrt{a - 2\sqrt{a - 1}}$$

3. Evaluate:
   - **(a)** $A = \displaystyle\sum_{k=0}^{n} C_n^k$;
   - **(b)** $B = \displaystyle\prod_{k=1}^{n} \left(1 + \frac{1}{k}\right)$, where $n \in \mathbb{N}^*$.

---

### Exercise 3: Bounds, suprema, infima, maxima, and minima
**Topic:** Suprema and infima of subsets of the real numbers | **Difficulty:** Medium

Let $A$ be a subset of $\mathbb{R}$ with the usual order. For each of the following, determine $\operatorname{Maj}(A)$ (the upper bounds), $\operatorname{Min}(A)$ (the lower bounds), $\sup A$, $\inf A$, $\min A$, and $\max A$:

- **(a)** The intervals $[-\alpha, \alpha]$, $[-\alpha, \alpha[$, $]-\alpha, \alpha]$, and $]-\alpha, \alpha[$, where $\alpha > 0$.
- **(b)** $A = \{x \in \mathbb{R} : x^2 < 2\}$.
- **(c)** $A = \left\{1 - \dfrac{1}{n} : n \in \mathbb{N}^*\right\}$.

---

### Exercise 4: Diameter of a bounded set
**Topic:** Supremum and bounded sets | **Difficulty:** Medium

Let $A$ be a nonempty bounded subset of $\mathbb{R}$ and let $B = \{|x - y| : (x, y) \in A^2\}$.

1. Explain why $B$ is bounded above.
2. Let $\sup B$ denote the supremum of $B$. Show that $\sup B = \sup(A) - \inf(A)$.

---

### Exercise 5: Suprema and infima of set operations
**Topic:** Suprema and infima of unions, intersections, sums, and negatives | **Difficulty:** Hard

Let $\mathcal{P}_B(\mathbb{R})$ denote the collection of bounded subsets of $\mathbb{R}$. Show for $A, B \in \mathcal{P}_B(\mathbb{R})$ that:

1. **(a)** $\sup(A \cup B) = \max(\sup A, \sup B)$; **(b)** $\inf(A \cup B) = \min(\inf A, \inf B)$.
2. If $A \cap B \neq \emptyset$, then **(a)** $\sup(A \cap B) \leq \min(\sup A, \sup B)$; **(b)** $\inf(A \cap B) \geq \max(\inf A, \inf B)$.
3. $\sup(A + B) = \sup A + \sup B$.
4. $\inf(A + B) = \inf A + \inf B$, where $A + B = \{x + y : x \in A, y \in B\}$.
5. **(a)** $\sup(-A) = -\inf A$; **(b)** $\inf(-A) = -\sup A$, where $-A = \{-x : x \in A\}$.

---

### Exercise 6: Supremum, infimum, and extrema of four sequences
**Topic:** Suprema, infima, and extrema of sequences of real numbers | **Difficulty:** Hard

Using the characterizations of supremum and infimum, show that:

1. $\sup A = \dfrac{3}{2}$, $\inf A = 1$ for $A = \left\{\dfrac{3n + 1}{2n + 1} : n \in \mathbb{N}\right\}$.
2. $\sup B = 2$, $\inf B = 0$ for $B = \left\{\dfrac{1}{n} + \dfrac{1}{n^2} : n \in \mathbb{N}^*\right\}$.
3. $\sup C = 1$, $\inf C = 0$ for $C = \{e^{-n} : n \in \mathbb{N}\}$.
4. $\sup D = -1$, $\inf D = -2$ for $D = \left\{\dfrac{1}{n^2} - 2 : n \in \mathbb{N}^*\right\}$.
5. Determine $\max A$, $\min A$, $\max B$, $\min B$, $\max C$, $\min C$, $\max D$, and $\min D$, whenever they exist.