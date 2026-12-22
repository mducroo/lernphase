/* Twins for Correct mode: one pattern = a few logged mistakes with the same cause.
   ids   Todoist ids of the logged mistakes this pattern covers
   rule  the one line to keep (cheatsheet / Anki)
   redo  [reference, task] pairs · start = first line if stuck · min = minutes
   must  what has to be on the page · sol = model solution · note = caveat
   twins new tasks with the same trick: q, src, min, and any of
         fields [question, kind(num|set|text), accepted answers] · tf [claim, true/false, why] · must · sol
   Text: $…$ is maths, **bold**, "| " starts a code line, "- " a bullet, "^tree " a 2-3 tree as JSON. */
(()=>{
const R=String.raw;
window.LP_TWINS=[

/* ===================== DM · HS22 ===================== */
{s:'d',paper:'HS22',id:'d-injsurj',t:'Injective / surjective proofs',
 ids:['6jFHVQMHF5qWx827','6jFHVQPgr8pRg5h7','6jFHVQQ9rj85C9Qf','6jFHVQRH6v3wr6Wf'],
 rule:R`**Injective:** let a, b be arbitrary with f(a) = f(b), end at a = b. **Surjective:** let b in the codomain be arbitrary, name an a with f(a) = b. Before every step: which set does this element live in?`,
 redo:[['1d',R`$f: X \to Y$ and $g: Y \to X$, and $f \circ g \circ f$ is injective and surjective. Prove: $f$ injective, $f$ surjective, $g$ injective, $g$ surjective.`]],
 start:R`Let $a, b \in X$ be arbitrary with $f(a) = f(b)$. Now apply $g$ to both sides, then $f$.`,min:15,
 must:[R`Each part starts with arbitrary elements of the right set: $X$ for $f$ injective and $g$ surjective, $Y$ for the other two`,R`Each step names what it uses: $f \circ g \circ f$ injective, $f$ surjective, …`,R`Surjective parts name one concrete preimage`,R`The last line is the claim, and it wasn't used before that`],
 sol:R`**f injective.** Let $a, b \in X$ with $f(a) = f(b)$. Then $f(g(f(a))) = f(g(f(b)))$. Since $f \circ g \circ f$ is injective, $a = b$.
**f surjective.** Let $y \in Y$. Since $f \circ g \circ f$ is surjective, there is an $x \in X$ with $f(g(f(x))) = y$. Set $a := g(f(x)) \in X$. Then $f(a) = y$.
**g injective.** Let $c, d \in Y$ with $g(c) = g(d)$. Since $f$ is surjective, $c = f(a)$ and $d = f(b)$ for some $a, b \in X$. Then $f(g(f(a))) = f(g(c)) = f(g(d)) = f(g(f(b)))$, so $a = b$ because $f \circ g \circ f$ is injective. Hence $c = f(a) = f(b) = d$.
**g surjective.** Let $x \in X$. Since $f \circ g \circ f$ is surjective, there is an $x' \in X$ with $f(g(f(x'))) = f(x)$. Since $f$ is injective, $g(f(x')) = x$. So $y := f(x') \in Y$ satisfies $g(y) = x$.`,
 twins:[
 {src:'New task',min:12,q:R`Let $f: A \to B$ and $g: B \to C$ be functions such that $g \circ f$ is bijective.
- Prove that $f$ is injective.
- Prove that $g$ is surjective.
- Show with a concrete example that $f$ doesn't have to be surjective.`,
  must:[R`$a, a' \in A$ arbitrary with $f(a) = f(a')$, ends at $a = a'$`,R`$c \in C$ arbitrary, preimage is an element of $B$ (not of $A$)`,R`Example with sets and all function values written out`],
  sol:R`**f injective.** Let $a, a' \in A$ with $f(a) = f(a')$. Then $g(f(a)) = g(f(a'))$, and $g \circ f$ is injective, so $a = a'$.
**g surjective.** Let $c \in C$. Since $g \circ f$ is surjective, there is an $a \in A$ with $g(f(a)) = c$. Then $b := f(a) \in B$ satisfies $g(b) = c$.
**Example.** $A = \{1\}$, $B = \{1, 2\}$, $C = \{1\}$, $f(1) = 1$, $g(1) = g(2) = 1$. Then $g \circ f$ is bijective, but $2 \in B$ has no preimage under $f$.`},
 {src:'Old exam · FS19 1b',min:12,q:R`Let $f: A \to B$ and $S, T \subseteq A$. Recall $f(S) = \{f(a) \mid a \in S\}$.
- Prove: if $f$ is injective, then $f(S \cap T) = f(S) \cap f(T)$. Justify each step.
- Show that this can fail when $f$ isn't injective.`,
  must:[R`Two inclusions, each starting with an arbitrary $y$`,R`In ⊇ there are two preimages, one in $S$ and one in $T$, and injectivity makes them equal`,R`Counterexample with concrete sets`],
  sol:R`**⊆** Let $y \in f(S \cap T)$. Then $y = f(a)$ with $a \in S$ and $a \in T$, so $y \in f(S)$ and $y \in f(T)$. (No injectivity needed.)
**⊇** Let $y \in f(S) \cap f(T)$. Then $y = f(s)$ with $s \in S$ and $y = f(t)$ with $t \in T$. From $f(s) = f(t)$ and injectivity, $s = t$. So $s \in S \cap T$ and $y = f(s) \in f(S \cap T)$.
**Counterexample.** $A = \{1, 2\}$, $f(1) = f(2) = 0$, $S = \{1\}$, $T = \{2\}$. Then $f(S \cap T) = \varnothing$, but $f(S) \cap f(T) = \{0\}$.`}]},

{s:'d',paper:'HS22',id:'d-poset',t:'Partial order proofs',
 ids:['6jFHVQM8rvF8xcmf','6jFHVQJx3RWxHmpf'],
 rule:R`Reflexive, antisymmetric, transitive, each with **arbitrary elements of the actual set** (on ℕ² that's (a, b), not (a, a)). An ∨ in the definition means **cases**: two of them in transitivity give 4.`,
 redo:[['1c',R`On $\mathbb{N}^2$: $(a,b) \preceq (c,d) \iff (a,b) = (c,d) \,\lor\, (a < c \land a + d \le b + c)$. Prove that $\preceq$ is a partial order.`]],
 start:R`Let $(a, b) \in \mathbb{N}^2$ be arbitrary. Since $(a,b) = (a,b)$, …`,min:12,
 must:[R`Reflexivity for an arbitrary $(a, b)$`,R`Antisymmetry: both strict parts together give $a < c$ and $c < a$, impossible`,R`Transitivity: the equality cases, then strict + strict with the two inequalities added up`],
 sol:R`**Reflexive.** Let $(a,b) \in \mathbb{N}^2$. $(a,b) = (a,b)$, so $(a,b) \preceq (a,b)$.
**Antisymmetric.** Let $(a,b) \preceq (c,d)$ and $(c,d) \preceq (a,b)$. If they were different, the second part would hold both times, so $a < c$ and $c < a$. Contradiction. So $(a,b) = (c,d)$.
**Transitive.** Let $(a,b) \preceq (c,d)$ and $(c,d) \preceq (e,f)$.
- $(a,b) = (c,d)$: then $(a,b) = (c,d) \preceq (e,f)$.
- $(c,d) = (e,f)$: then $(a,b) \preceq (c,d) = (e,f)$. These two cover three of the four cases.
- Both strict: $a < c < e$, so $a < e$. Adding $a + d \le b + c$ and $c + f \le d + e$ gives $a + d + c + f \le b + c + d + e$, so $a + f \le b + e$. Hence $(a,b) \preceq (e,f)$.`,
 twins:[
 {src:'New task',min:12,q:R`On $\mathbb{N}^2$ define $(a,b) \sqsubseteq (c,d) \iff (a,b) = (c,d) \,\lor\, a + b < c + d$.
- Prove that $\sqsubseteq$ is a partial order.
- Is it a total order? Justify.`,
  must:[R`Reflexivity for an arbitrary $(a,b)$`,R`Transitivity with all 4 cases covered`,R`Two concrete incomparable elements`],
  sol:R`**Reflexive.** Let $(a,b) \in \mathbb{N}^2$. $(a,b) = (a,b)$, so $(a,b) \sqsubseteq (a,b)$.
**Antisymmetric.** Let $(a,b) \sqsubseteq (c,d)$ and $(c,d) \sqsubseteq (a,b)$. If they were different, $a+b < c+d$ and $c+d < a+b$, contradiction. So they're equal.
**Transitive.** Let $(a,b) \sqsubseteq (c,d) \sqsubseteq (e,f)$. If $(a,b) = (c,d)$ or $(c,d) = (e,f)$, replace the equal pair and we're done. Otherwise $a+b < c+d < e+f$, so $(a,b) \sqsubseteq (e,f)$.
**Not total.** $(0,1)$ and $(1,0)$ are different and both have sum 1, so neither $(0,1) \sqsubseteq (1,0)$ nor $(1,0) \sqsubseteq (0,1)$.`},
 {src:'Old exam · HS14 2c (5 P)',min:12,q:R`On $\mathbb{N}$ (with 0) define $a \mathrel{\rho} b \iff \exists k \in \mathbb{N}:\ a = 5^k b$. Prove that $\rho$ is a partial order.`,
  must:[R`Reflexivity names the $k$ ($k = 0$)`,R`Antisymmetry handles $a = 0$ separately`,R`Transitivity: two different exponents, not the same $k$ twice`],
  sol:R`**Reflexive.** Let $a \in \mathbb{N}$. $a = 5^0 a$, so $a \mathrel{\rho} a$.
**Antisymmetric.** Let $a = 5^k b$ and $b = 5^l a$. Then $a = 5^{k+l} a$. If $a = 0$, then $b = 5^l \cdot 0 = 0 = a$. If $a \ne 0$, then $5^{k+l} = 1$, so $k = l = 0$ and $a = b$.
**Transitive.** Let $a = 5^k b$ and $b = 5^l c$. Then $a = 5^{k+l} c$ with $k + l \in \mathbb{N}$, so $a \mathrel{\rho} c$.`}]},

{s:'d',paper:'HS22',id:'d-gcd',t:'gcd and Bézout',
 ids:['6jFHVQXXxRjqRGRf','6jFHVQfJwJfmpmHf','6jFHVQg3Q8WRwCH7'],
 rule:R`Number: Euclid, always, it takes a minute. Proof without primes: write each gcd as **ua + vb** (Bézout), multiply out, and show every summand is divisible.`,
 redo:[['2a.3',R`Compute $\gcd(455, 182)$.`],['2a.4',R`$\gcd(a, b) = 1$. Which values can $\gcd(3a, 7b)$ have?`],['2c',R`Prove without primes: $\gcd(a, bc) \mid \gcd(a, b) \cdot \gcd(a, c)$ for all $a, b, c \in \mathbb{N} \setminus \{0\}$.`]],
 start:R`2c: By Bézout there are $u, v, s, t \in \mathbb{Z}$ with $\gcd(a,b) = ua + vb$ and $\gcd(a,c) = sa + tc$.`,min:15,
 must:[R`2a.3: 91`,R`2a.4: 1, 3, 7, 21`,R`2c: both Bézout equations with four different coefficients, the product multiplied out, and every summand contains $a$ or $bc$`],
 sol:R`**2a.3** $455 = 2 \cdot 182 + 91$ and $182 = 2 \cdot 91$, so the gcd is 91.
**2a.4** 3 divides it exactly if $3 \mid b$, and 7 exactly if $7 \mid a$. Nothing else can be shared. Values: 1, 3, 7, 21.
**2c** Let $u, v, s, t \in \mathbb{Z}$ with $\gcd(a,b) = ua + vb$ and $\gcd(a,c) = sa + tc$. Then
$$\gcd(a,b) \cdot \gcd(a,c) = (ua + vb)(sa + tc) = a\,(usa + utc + vsb) + vt \cdot bc.$$
$\gcd(a, bc)$ divides $a$ and $bc$, so it divides both summands and therefore the product.`,
 twins:[
 {src:'Old exams · FS18 3a, HS19 2c + new',min:15,q:R`Two numbers, then one proof.
Proof: let $a, b, c \in \mathbb{Z} \setminus \{0\}$ with $a \mid bc$ and $\gcd(a, b) = 1$. Prove, without primes, that $a \mid c$.`,
  fields:[[R`$\gcd(1188, 954)$`,'num',['18']],[R`$\gcd(a,b) = 1$. All possible values of $\gcd(5a, 4b)$`,'set',['1 2 4 5 10 20']]],
  must:[R`$ua + vb = 1$ from Bézout`,R`Multiplied by $c$: $uac + vbc = c$`,R`Says why $a$ divides each summand`],
  sol:R`**Numbers.** $1188 = 954 + 234$, $954 = 4 \cdot 234 + 18$, $234 = 13 \cdot 18$, so 18. For $\gcd(5a, 4b)$: a factor 5 if $5 \mid b$, and a factor $\gcd(a, 4) \in \{1, 2, 4\}$. Together 1, 2, 4, 5, 10, 20.
**Proof.** Since $\gcd(a,b) = 1$, there are $u, v \in \mathbb{Z}$ with $ua + vb = 1$. Multiplying by $c$ gives $uac + vbc = c$. $a$ divides $uac$, and $a$ divides $vbc$ because $a \mid bc$. So $a$ divides the sum, which is $c$.`},
 {src:'Old exam · HS17 3a + new',min:15,q:R`Two numbers, then one proof.
Proof: let $a, b, c \in \mathbb{N} \setminus \{0\}$ with $\gcd(a,b) = 1$ and $\gcd(a,c) = 1$. Prove, without primes, that $\gcd(a, bc) = 1$.`,
  fields:[[R`$\gcd(966, 1081)$`,'num',['23']],[R`$\gcd(a,b) = 1$. All possible values of $\gcd(2a, 9b)$`,'set',['1 2 3 6 9 18']]],
  must:[R`Two Bézout equations, multiplied together`,R`An arbitrary common divisor of $a$ and $bc$ divides 1`],
  sol:R`**Numbers.** $1081 = 966 + 115$, $966 = 8 \cdot 115 + 46$, $115 = 2 \cdot 46 + 23$, $46 = 2 \cdot 23$, so 23. For $\gcd(2a, 9b)$: a factor 2 if $2 \mid b$, and a factor $\gcd(a, 9) \in \{1, 3, 9\}$. Together 1, 2, 3, 6, 9, 18.
**Proof.** Let $ua + vb = 1$ and $sa + tc = 1$. Multiplying: $1 = a\,(usa + utc + vsb) + vt \cdot bc$. Let $d \ge 1$ be a common divisor of $a$ and $bc$. Then $d$ divides both summands, so $d \mid 1$ and $d = 1$. Hence $\gcd(a, bc) = 1$.`}]},

{s:'d',paper:'HS22',id:'d-count',t:'Countable or not',
 ids:['6jFHVQWvfvXq9r8f'],
 rule:R`**Decide first.** Each element fits into a finite description → countable: injection into {0,1}*. Each element holds infinitely many free choices → uncountable: injection from {0,1}^∞.`,
 redo:[['1e',R`$S = \{A \subseteq \mathbb{N} \mid A \text{ or } \mathbb{N} \setminus A \text{ is finite}\}$. Prove or disprove that $S$ is countable.`]],
 start:R`$S$ is countable. Let $F$ be the set of all finite subsets of $\mathbb{N}$. We define an injection $F \to \{0,1\}^*$ …`,min:12,
 must:[R`First sentence says countable`,R`A concrete injection for the finite sets, and why it's injective`,R`The co-finite sets go through the complement`,R`Union of two countable sets, with the theorem named (3.22)`],
 sol:R`$S$ is countable. Let $F$ be the set of finite subsets of $\mathbb{N}$ and $C$ the set of subsets with a finite complement, so $S = F \cup C$.
**F is countable.** Map $\varnothing$ to $\epsilon$ and a nonempty $A$ to the string $s_0 s_1 \dots s_m$ with $m = \max(A)$ and $s_i = 1$ exactly if $i \in A$. The string determines $A$, so this is an injection $F \to \{0,1\}^*$, and $\{0,1\}^*$ is countable (Theorem 3.18).
**C is countable.** $A \mapsto \mathbb{N} \setminus A$ is an injection $C \to F$.
As a union of two countable sets, $S$ is countable (Theorem 3.22).`,
 twins:[
 {src:'Old exam · FS14 3c (6 P)',min:12,q:R`Let $E$ be the set of all functions $f: \mathbb{N} \to \{0,1\}$ that take the value 1 at only finitely many places. Is $E$ countable? Prove your answer.`,
  must:[R`First sentence says countable`,R`A concrete injection, including what happens to the zero function`,R`Why two different functions get different images`],
  sol:R`$E$ is countable. We give an injection $\varphi: E \to \{0,1\}^*$. The zero function goes to $\epsilon$. For any other $f$ let $m$ be the largest number with $f(m) = 1$ (it exists, there are only finitely many) and set $\varphi(f) = f(0) f(1) \dots f(m)$.
**Injective:** from the string we get $f$ back, since $f(i)$ is its $i$-th symbol for $i \le m$ and 0 afterwards. So $\varphi(f) = \varphi(g)$ implies $f = g$.
$\{0,1\}^*$ is countable (Theorem 3.18), so $E$ is countable.`},
 {src:'Old exam · FS19 1d (4 P)',min:12,q:R`Is the set of all bijections $f: \mathbb{N} \to \mathbb{N}$ countable? Prove your answer.`,
  must:[R`First sentence says uncountable`,R`Injection **from** $\{0,1\}^\infty$, so it goes the other way round`,R`Why each $f_s$ really is a bijection`],
  sol:R`It is uncountable. We give an injection from $\{0,1\}^\infty$ into the set of bijections. For $s = s_0 s_1 s_2 \dots$ let $f_s$ swap $2i$ and $2i+1$ if $s_i = 1$, and leave both where they are if $s_i = 0$.
**Bijection:** applying $f_s$ twice gives the identity, so $f_s$ is its own inverse.
**Injective:** if $s \ne t$, they differ at some $i$. Then exactly one of $f_s, f_t$ moves $2i$, so $f_s \ne f_t$.
If the set of bijections were countable, $\{0,1\}^\infty$ would be too, which contradicts Theorem 3.23.`}]},

{s:'d',paper:'HS22',id:'d-group',t:'Subgroup and homomorphism proofs',
 ids:['6jFHVR38x7Rjj96f','6jFHVQV8QwFw3Fv7'],
 rule:R`Subgroup = 3 headings: **closed, neutral element, inverses**. Homomorphism: "Let a, b ∈ G be arbitrary", then one equality per line with the property that gives it.`,
 redo:[['3d',R`$G$ abelian. Prove that $H = \{x \in G \mid \operatorname{ord}(x) \ne \infty\}$ is a subgroup of $G$.`],['3c',R`$\varphi: G \to H$ and $\phi: H \to J$ are group homomorphisms. Prove that $\phi \circ \varphi$ is one too.`]],
 start:R`3d: I have to show (1) $a \cdot b \in H$ for all $a, b \in H$, (2) $e \in H$, (3) $a^{-1} \in H$ for all $a \in H$. For (1), let $m = \operatorname{ord}(a)$ and $n = \operatorname{ord}(b)$ …`,min:14,
 must:[R`3d: all three headings`,R`3d: says where "abelian" is used`,R`3c: $a, b \in G$ introduced as arbitrary before the first equation`],
 sol:R`**3d** (1) Let $a, b \in H$ with $m = \operatorname{ord}(a)$, $n = \operatorname{ord}(b)$. Since $G$ is abelian, $(ab)^{mn} = a^{mn} b^{mn} = (a^m)^n (b^n)^m = e$. So $\operatorname{ord}(ab)$ is finite and $ab \in H$. (2) $\operatorname{ord}(e) = 1$, so $e \in H$. (3) Let $a \in H$, $m = \operatorname{ord}(a)$. Then $(a^{-1})^m = (a^m)^{-1} = e^{-1} = e$, so $a^{-1} \in H$.
**3c** Let $a, b \in G$ be arbitrary. Then
$$\phi(\varphi(a + b)) = \phi(\varphi(a) \odot \varphi(b)) = \phi(\varphi(a)) \otimes \phi(\varphi(b)).$$
The first step uses that $\varphi$ is a homomorphism, the second that $\phi$ is one.`,
 twins:[
 {src:'Old exam · HS18 3b (5 P)',min:12,q:R`Let $\langle G; * \rangle$ be a group and $H = \{a \in G \mid \forall b \in G:\ a * b = b * a\}$. Prove that $H$ is a subgroup of $G$.`,
  must:[R`Three headings`,R`In every part an arbitrary $b \in G$`,R`Inverse: multiply $a * b = b * a$ by $\hat a$ from both sides`],
  sol:R`**Closed.** Let $a, c \in H$ and $b \in G$ arbitrary. Then $(a * c) * b = a * (c * b) = a * (b * c) = (a * b) * c = (b * a) * c = b * (a * c)$, so $a * c \in H$.
**Neutral element.** For every $b \in G$: $e * b = b = b * e$, so $e \in H$.
**Inverses.** Let $a \in H$ and $b \in G$ arbitrary. From $a * b = b * a$, multiplying by $\hat a$ from the left and from the right gives $b * \hat a = \hat a * b$. So $\hat a \in H$.`},
 {src:'Old exam · HS15 6b + new',min:12,q:R`Let $\varphi: G \to H$ be a group homomorphism and $K = \{g \in G \mid \varphi(g) = e_H\}$.
- Prove that $K$ is a subgroup of $G$.
- Prove that $g * k * \hat g \in K$ for all $k \in K$ and all $g \in G$.`,
  must:[R`Three headings for the subgroup`,R`Lemma 5.5 named for $\varphi(e_G) = e_H$ and for the inverse`,R`Second part starts with arbitrary $k \in K$, $g \in G$`],
  sol:R`**Closed.** Let $a, b \in K$. $\varphi(a * b) = \varphi(a) \star \varphi(b) = e_H \star e_H = e_H$.
**Neutral element.** $\varphi(e_G) = e_H$ (Lemma 5.5), so $e_G \in K$.
**Inverses.** Let $a \in K$. By Lemma 5.5 $\varphi(\hat a)$ is the inverse of $\varphi(a) = e_H$, which is $e_H$. So $\hat a \in K$.
**Second part.** Let $k \in K$ and $g \in G$. $\varphi(g * k * \hat g) = \varphi(g) \star e_H \star \varphi(\hat g) = \varphi(g) \star \varphi(\hat g) = \varphi(g * \hat g) = \varphi(e_G) = e_H$.`}]},

{s:'d',paper:'HS22',id:'d-order',t:'Element orders and isomorphism',
 ids:['6jFHVQjWHv8rw2Q7','6jFHVQjfRjFMCvwf','6jFHVQR85Wmq7jP7'],
 rule:R`ord(x^k) = ord(x) / gcd(ord(x), k). In a product: **lcm** of the component orders. Not isomorphic: name an order that one group has and the other doesn't.`,
 redo:[['3a.2',R`$\operatorname{ord}(x) = 36$. What is the order of $(x^6, x^{16})$ in $G \times G$?`],['3a.3',R`Find a noncyclic group whose proper subgroups are all cyclic.`],['3b',R`Prove that $\langle \mathbb{Z}_{12}^*; \odot \rangle$ and $\langle \mathbb{Z}_4; \oplus \rangle$ are not isomorphic.`]],
 start:R`3b: $\mathbb{Z}_{12}^* = \{1, 5, 7, 11\}$. Now square every element.`,min:12,
 must:[R`3a.2: 18, from the orders 6 and 9`,R`3a.3: for example $\mathbb{Z}_2 \times \mathbb{Z}_2$`,R`3b: the orders of all elements of $\mathbb{Z}_{12}^*$, one element of order 4 in $\mathbb{Z}_4$, and why an isomorphism can't change orders`],
 sol:R`**3a.2** $\operatorname{ord}(x^6) = 36/6 = 6$ and $\operatorname{ord}(x^{16}) = 36/4 = 9$. $\operatorname{lcm}(6, 9) = 18$.
**3a.3** $\mathbb{Z}_2 \times \mathbb{Z}_2$: every element has order at most 2, so no element generates all 4. Proper subgroups have 1 or 2 elements and are cyclic.
**3b** $5^2 = 25 \equiv 1$, $7^2 = 49 \equiv 1$, $11^2 = 121 \equiv 1 \pmod{12}$, so $a \odot a = 1$ for every $a \in \mathbb{Z}_{12}^*$. Suppose $\psi: \mathbb{Z}_4 \to \mathbb{Z}_{12}^*$ is an isomorphism. Then $\psi(2) = \psi(1 \oplus 1) = \psi(1) \odot \psi(1) = 1 = \psi(0)$, so $\psi$ isn't injective. Contradiction.`,
 twins:[
 {src:'New task',min:12,q:R`Two numbers, then one proof.
Proof: show that $\langle \mathbb{Z}_8^*; \odot \rangle$ and $\langle \mathbb{Z}_5^*; \odot \rangle$ are not isomorphic, although both have 4 elements.`,
  fields:[[R`$\operatorname{ord}(x) = 30$. Order of $(x^4, x^9)$ in $G \times G$`,'num',['30']],[R`How many elements of order 2 does $\mathbb{Z}_2 \times \mathbb{Z}_4$ have?`,'num',['3']]],
  must:[R`Squares of 1, 3, 5, 7 modulo 8 are all 1`,R`2 has order 4 modulo 5`,R`The step from "different orders" to "no isomorphism"`],
  sol:R`**Numbers.** $30/\gcd(30,4) = 15$ and $30/\gcd(30,9) = 10$, lcm 30. Order 2 in $\mathbb{Z}_2 \times \mathbb{Z}_4$: $(1,0), (0,2), (1,2)$, so 3.
**Proof.** $\mathbb{Z}_8^* = \{1,3,5,7\}$ and $1^2, 3^2, 5^2, 7^2 \equiv 1 \pmod 8$. In $\mathbb{Z}_5^*$: $2^1 = 2$, $2^2 = 4$, $2^3 = 3$, $2^4 = 1$, so $2^2 \ne 1$. Suppose $\psi: \mathbb{Z}_5^* \to \mathbb{Z}_8^*$ is an isomorphism. Then $\psi(4) = \psi(2)\odot\psi(2) = 1 = \psi(1)$, so $\psi$ isn't injective. Contradiction.`},
 {src:'Old exam · HS18 3a + new',min:12,q:R`One number, then one proof.
Proof: is $\langle \mathbb{Z}_{12}; \oplus \rangle$ isomorphic to $\langle \mathbb{Z}_2; \oplus \rangle \times \langle \mathbb{Z}_6; \oplus \rangle$? Prove your answer.`,
  fields:[[R`$\operatorname{ord}(x) = 20$. Order of $(x^8, x^{15})$ in $G \times G$`,'num',['20']]],
  must:[R`The answer: no`,R`1 has order 12 in $\mathbb{Z}_{12}$`,R`Why 6 times any element of $\mathbb{Z}_2 \times \mathbb{Z}_6$ is $(0,0)$`],
  sol:R`**Number.** $20/\gcd(20,8) = 5$ and $20/\gcd(20,15) = 4$, lcm 20.
**Proof.** Not isomorphic. For every $(a,b) \in \mathbb{Z}_2 \times \mathbb{Z}_6$, adding it to itself 6 times gives $(R_2(6a), R_6(6b)) = (0,0)$. In $\mathbb{Z}_{12}$, adding 1 to itself 6 times gives $6 \ne 0$. Suppose $\psi: \mathbb{Z}_{12} \to \mathbb{Z}_2 \times \mathbb{Z}_6$ is an isomorphism. Then $\psi(6)$ is 6 times $\psi(1)$, so $\psi(6) = (0,0) = \psi(0)$. Not injective, contradiction.`}]},

{s:'d',paper:'HS22',id:'d-poly',t:'Polynomials and finite fields',
 ids:['6jFHVQq9qX7FRvFf','6jFHVQxJ28Wrhjv7','6jFHVR3q9VhCr9rf'],
 rule:R`Degree-1 factors = roots: plug in **every** element. Remainders: use the modulus as a replacement rule (x² + 1 → x² = −1). Field with q elements: every order divides **q − 1**.`,
 redo:[['3a.4',R`All monic divisors of degree 1 of $x^4 + 2x + 1$ in $\mathbb{Z}_3[x]$.`],['3a.5',R`$R_{x^2+1}(x^6)$ in $\mathbb{Z}_3[x]$.`],['3e',R`$F = \mathbb{Z}_2[x]_{p(x)}$ with $p$ irreducible of degree 5. How many solutions $(a,b) \in F \times F$ does $a^2 + b^2 + ab = 0$ have? Hint: $(a-b)(a^2+b^2+ab) = a^3 - b^3$.`]],
 start:R`3e: $F$ is a field with $2^5 = 32$ elements, so $F^*$ has 31. If $(a,b)$ is a solution, the hint gives $a^3 = b^3$.`,min:18,
 must:[R`3a.4: $x + 1$`,R`3a.5: 2`,R`3e: $|F^*| = 31$, the case $b = 0$, the order of $ab^{-1}$ divides 3 and 31, and the answer 1`],
 sol:R`**3a.4** $p(0) = 1$, $p(1) = 4 = 1$, $p(2) = 16 + 4 + 1 = 21 = 0$. Only root 2, so the only divisor is $x - 2 = x + 1$.
**3a.5** $x^2 = -1$, so $x^6 = (-1)^3 = -1 = 2$.
**3e** $F$ has 32 elements, so $|F^*| = 31$. Let $(a,b)$ be a solution. By the hint $a^3 = b^3$.
- $b = 0$: then $a^2 = 0$, so $a = 0$. $(0,0)$ is a solution.
- $b \ne 0$: then $(ab^{-1})^3 = 1$, so $\operatorname{ord}(ab^{-1})$ divides 3. It also divides 31. So it's 1 and $a = b$. Then $0 = a^2 + a^2 + a^2 = a^2$ (characteristic 2), so $a = 0 = b$. Contradiction.
Exactly **one** solution, $(0,0)$.`,
 twins:[
 {src:'Old exam · HS18 3a + new',min:15,q:R`Two computations, then one proof.
Proof: let $p(x) \in \mathbb{Z}_2[x]$ be irreducible of degree 5 and $F = \mathbb{Z}_2[x]_{p(x)}$. Prove that every element of $F$ except 0 and 1 generates $F^*$.`,
  fields:[[R`All roots of $2x^2 + 3x + 1$ in $\mathbb{Z}_5$`,'set',['2 4']],[R`$R_{x^2+x+1}(x^5)$ in $\mathbb{Z}_2[x]$`,'text',['x+1','1+x']]],
  must:[R`$|F^*| = 31$, with the reason`,R`The order of an element divides 31, and 31 is prime`,R`Order 1 only for the element 1`],
  sol:R`**Roots.** Plugging in 0 to 4 gives 1, 1, 0, 3, 0. Roots 2 and 4. **Remainder.** $x^2 = x + 1$, $x^3 = x^2 + x = 1$, so $x^5 = x^3 \cdot x^2 = x + 1$.
**Proof.** $p$ is irreducible, so $F$ is a field with $2^5 = 32$ elements and $F^*$ is a group with 31 elements. Let $a \in F \setminus \{0, 1\}$. $\operatorname{ord}(a)$ divides 31 (Lagrange), and 31 is prime, so $\operatorname{ord}(a) \in \{1, 31\}$. Since $a \ne 1$, it's 31. So $a$ generates all of $F^*$.`},
 {src:'Old exam · FS14 1h + new',min:15,q:R`Two computations, then one count with proof.
$F = \mathbb{Z}_2[x]_{p(x)}$ with $p$ irreducible of degree 5. How many pairs $(a,b) \in F \times F$ satisfy $a^3 = b^3$? Prove it.`,
  fields:[[R`All roots of $x^3 + 1$ in $\mathbb{Z}_5$`,'set',['4']],[R`$R_{x^2+2}(x^4)$ in $\mathbb{Z}_5[x]$`,'num',['4']],[R`Number of pairs`,'num',['32']]],
  must:[R`Case $b = 0$`,R`$\operatorname{ord}(ab^{-1})$ divides 3 and 31`,R`So $a = b$, and every pair $(a,a)$ works`],
  sol:R`**Roots.** $0, 1, 2, 3, 4 \mapsto 1, 2, 4, 3, 0$. Only 4. **Remainder.** $x^2 = -2 = 3$, so $x^4 = 9 = 4$.
**Count.** $|F| = 32$, $|F^*| = 31$. Let $a^3 = b^3$. If $b = 0$, then $a^3 = 0$, so $a = 0 = b$. If $b \ne 0$, then $(ab^{-1})^3 = 1$, so the order of $ab^{-1}$ divides 3 and 31. It's 1, so $a = b$. The other way round, every pair $(a,a)$ is a solution. That's **32** pairs.`}]},

{s:'d',paper:'HS22',id:'d-proofsys',t:'Proof systems',
 ids:['6jFHVQX5jhGJ4vh7'],
 rule:R`**Complete:** every true statement has a proof. **Sound:** nothing false has a proof. To disprove, take one statement and one proof string and choose τ and φ.`,
 redo:[['4c',R`$\Pi_3 = (S_1 \times S_2, P_1 \times P_2, \tau_3, \phi_3)$ with $\tau_3(s_1, s_2) = 1 \iff \tau_1(s_1) \ne \tau_2(s_2)$ and $\phi_3 = 1 \iff \phi_1(s_1,p_1) \ne \phi_2(s_2,p_2)$. Prove or disprove: if $\Pi_3$ is complete, then $\Pi_1$ or $\Pi_2$ is complete.`]],
 start:R`Try to disprove it. Let $S_1 = S_2 = \{s\}$ and $P_1 = P_2 = \{p\}$. When is $\Pi_1$ not complete? Choose $\tau_1(s)$ and $\phi_1(s,p)$ so that it fails.`,min:10,
 must:[R`Says "false" first`,R`All eight parts given: $S, P, \tau, \phi$ for both systems`,R`Checks that $\Pi_3$ is complete and that $\Pi_1$ and $\Pi_2$ both aren't`],
 sol:R`The statement is **false**. Let $S_1 = S_2 = \{s\}$, $P_1 = P_2 = \{p\}$, $\tau_1(s) = \tau_2(s) = 1$ and $\phi_1(s,p) = \phi_2(s,p) = 0$.
**Not complete:** $s$ is true in $\Pi_1$ but has no proof. Same for $\Pi_2$.
**$\Pi_3$ is complete:** the only statement is $(s,s)$, and $\tau_3(s,s) = 0$ because $\tau_1(s) = \tau_2(s)$. There is no true statement, so every true statement has a proof.`,
 twins:[
 {src:'New task',min:12,q:R`Let $\Pi_1 = (S_1, P_1, \tau_1, \phi_1)$ and $\Pi_2 = (S_2, P_2, \tau_2, \phi_2)$ be proof systems and $\Pi = (S_1 \times S_2, P_1 \times P_2, \tau, \phi)$ with
$\tau(s_1,s_2) = 1 \iff \tau_1(s_1) = 1$ **and** $\tau_2(s_2) = 1$,
$\phi((s_1,s_2),(p_1,p_2)) = 1 \iff \phi_1(s_1,p_1) = 1$ **or** $\phi_2(s_2,p_2) = 1$.
Prove or disprove:
- If $\Pi_1$ and $\Pi_2$ are complete, then $\Pi$ is complete.
- If $\Pi_1$ and $\Pi_2$ are sound, then $\Pi$ is sound.`,
  must:[R`First: true. Starts with an arbitrary $(s_1,s_2)$ with $\tau = 1$ and names a proof`,R`Second: false. A full counterexample, and a check that $\Pi_1$ and $\Pi_2$ really are sound`],
  sol:R`**First: true.** Let $(s_1, s_2)$ with $\tau(s_1,s_2) = 1$. Then $\tau_1(s_1) = 1$ and $\tau_2(s_2) = 1$. Both systems are complete, so there are $p_1, p_2$ with $\phi_1(s_1,p_1) = 1$ and $\phi_2(s_2,p_2) = 1$. Then $\phi((s_1,s_2),(p_1,p_2)) = 1$.
**Second: false.** $S_1 = S_2 = \{s\}$, $P_1 = P_2 = \{p\}$, $\tau_1(s) = 1$, $\phi_1(s,p) = 1$, $\tau_2(s) = 0$, $\phi_2(s,p) = 0$. $\Pi_1$ is sound (its only proof is for a true statement), and $\Pi_2$ is sound (nothing has a proof). But $\phi((s,s),(p,p)) = 1$ and $\tau(s,s) = 0$, so $\Pi$ isn't sound.`},
 {src:'Old exam · HS14 7f (6 P)',min:12,q:R`Let $S = P = \mathbb{N}$ and $\phi(s,p) = 1 \iff 1 < p < s \land p \mid s$. Find a function $\tau: S \to \{0,1\}$ that isn't 1 everywhere, so that $(S, P, \tau, \phi)$ is sound but not complete. Prove both.`,
  must:[R`A concrete $\tau$`,R`Sound: starts with $\phi(s,p) = 1$, ends with $\tau(s) = 1$`,R`Not complete: one concrete $s$ with $\tau(s) = 1$ and no proof`],
  sol:R`For example $\tau(s) = 1 \iff s \ge 2$. It isn't 1 everywhere, since $\tau(0) = \tau(1) = 0$.
**Sound.** Let $\phi(s,p) = 1$. Then $1 < p < s$, so $s \ge 2$ and $\tau(s) = 1$.
**Not complete.** $\tau(2) = 1$, but there is no $p$ with $1 < p < 2$, so 2 has no proof.`}]},

{s:'d',paper:'HS22',id:'d-calc',t:'Derivations in a calculus',
 ids:['6jFHVQX4Xq87FGr7'],
 rule:R`Work backwards from the goal. Write the instance next to **every** line: rule, F = …, G = …. Two implications in a row → chain them with the transitivity rule, then R1 twice.`,
 redo:[['4d',R`Rules: $\{F, F \to G\} \vdash_{R_1} G$ · $\varnothing \vdash_{R_2} F \to (G \to F)$ · $\varnothing \vdash_{R_3} (\lnot F \to \lnot G) \to (G \to F)$ · $\varnothing \vdash_{R_4} (F \to G) \to ((G \to H) \to (F \to H))$. Derive $\lnot A \to (A \to B)$ from $\varnothing$.`]],
 start:R`$R_3$ with $F = B$, $G = A$ gives $(\lnot B \to \lnot A) \to (A \to B)$. So you still need $\lnot A \to (\lnot B \to \lnot A)$.`,min:12,
 must:[R`5 lines, each with the rule and the instance`,R`$R_3$ used with $F = B$ and $G = A$, not the other way round`,R`$R_1$ twice at the end, with the line numbers`],
 sol:R`1. $\lnot A \to (\lnot B \to \lnot A)$ · $R_2$, $F = \lnot A$, $G = \lnot B$
2. $(\lnot B \to \lnot A) \to (A \to B)$ · $R_3$, $F = B$, $G = A$
3. $(\lnot A \to (\lnot B \to \lnot A)) \to (((\lnot B \to \lnot A) \to (A \to B)) \to (\lnot A \to (A \to B)))$ · $R_4$, $F = \lnot A$, $G = \lnot B \to \lnot A$, $H = A \to B$
4. $((\lnot B \to \lnot A) \to (A \to B)) \to (\lnot A \to (A \to B))$ · $R_1$ on 1, 3
5. $\lnot A \to (A \to B)$ · $R_1$ on 2, 4`,
 twins:[
 {src:'New task, same calculus',min:12,q:R`Same four rules:
$\{F, F \to G\} \vdash_{R_1} G$ · $\varnothing \vdash_{R_2} F \to (G \to F)$ · $\varnothing \vdash_{R_3} (\lnot F \to \lnot G) \to (G \to F)$ · $\varnothing \vdash_{R_4} (F \to G) \to ((G \to H) \to (F \to H))$
Derive $(\lnot A \to \lnot B) \to (C \to (B \to A))$ from $\varnothing$.`,
  must:[R`5 lines, each with rule and instance`,R`$R_3$ first, then $R_2$ with $F = B \to A$ and $G = C$, chained with $R_4$`],
  sol:R`1. $(\lnot A \to \lnot B) \to (B \to A)$ · $R_3$, $F = A$, $G = B$
2. $(B \to A) \to (C \to (B \to A))$ · $R_2$, $F = B \to A$, $G = C$
3. $((\lnot A \to \lnot B) \to (B \to A)) \to (((B \to A) \to (C \to (B \to A))) \to ((\lnot A \to \lnot B) \to (C \to (B \to A))))$ · $R_4$, $F = \lnot A \to \lnot B$, $G = B \to A$, $H = C \to (B \to A)$
4. $((B \to A) \to (C \to (B \to A))) \to ((\lnot A \to \lnot B) \to (C \to (B \to A)))$ · $R_1$ on 1, 3
5. $(\lnot A \to \lnot B) \to (C \to (B \to A))$ · $R_1$ on 2, 4`},
 {src:'New task, same calculus',min:10,q:R`Same four rules:
$\{F, F \to G\} \vdash_{R_1} G$ · $\varnothing \vdash_{R_2} F \to (G \to F)$ · $\varnothing \vdash_{R_3} (\lnot F \to \lnot G) \to (G \to F)$ · $\varnothing \vdash_{R_4} (F \to G) \to ((G \to H) \to (F \to H))$
Derive $C$ from $\{A,\ A \to B,\ \lnot C \to \lnot B\}$.`,
  must:[R`Premises are marked as premises`,R`$R_3$ with $F = C$, $G = B$`,R`$R_1$ three times, with line numbers`],
  sol:R`1. $A$ · premise
2. $A \to B$ · premise
3. $B$ · $R_1$ on 1, 2
4. $\lnot C \to \lnot B$ · premise
5. $(\lnot C \to \lnot B) \to (B \to C)$ · $R_3$, $F = C$, $G = B$
6. $B \to C$ · $R_1$ on 4, 5
7. $C$ · $R_1$ on 3, 6`}]},

{s:'d',paper:'HS22',id:'d-pred',t:'Prenex form and models',
 ids:['6jFHVR7hRrQQ3W8f','6jFHVR7MgMxFGCx7','6jFHVQRHj9xCqmGf'],
 rule:R`Prenex: → becomes ¬ ∨ first, push ¬ inside (∀ flips to ∃), rename, then pull out. Model: start with a universe of **one** element, then two. "Find a formula": try the most trivial one.`,
 redo:[['4a.1',R`Find a formula $H$ with $x$ and $y$ free and $\forall x H \equiv \forall y H$.`],['4a.2',R`$F = P(x) \land \lnot Q(x)$, $G = \exists x\, \lnot(\lnot P(x) \to Q(x))$. Give an interpretation that is a model for $F$ but not for $G$.`],['4a.3',R`Prenex form of $(\forall x P(x)) \to (\exists x Q(x) \lor P(y))$.`]],
 start:R`4a.3: replace $\to$ first: $\lnot(\forall x P(x)) \lor (\exists x Q(x) \lor P(y))$.`,min:12,
 must:[R`4a.1: both variables really occur`,R`4a.2: $U$, $P$, $Q$ **and** a value for $x$`,R`4a.3: starts with $\exists x \exists z$, no $\forall$ left`],
 sol:R`**4a.1** For example $H = P(x,y) \lor \lnot P(x,y)$. It's always true, so both sides are.
**4a.2** $U = \{0\}$, $P(0) = 1$, $Q(0) = 0$, $x = 0$. $F$ is true. $G$ would need some $u$ with $P(u) = 0$ and $Q(u) = 0$, and there is none.
**4a.3** $\lnot \forall x P(x) \lor \exists x Q(x) \lor P(y) \equiv \exists x \lnot P(x) \lor \exists z Q(z) \lor P(y) \equiv \exists x \exists z\, (\lnot P(x) \lor Q(z) \lor P(y))$. The version with $\to$ inside, $\exists x \exists z (P(x) \to (Q(z) \lor P(y)))$, is the same.`,
 twins:[
 {src:'Old exam · HS14 7e + new',min:12,q:R`Three short ones.
- Find a formula $H$ with $x$ free and $\exists x H \equiv \forall x H$.
- Give a model for $\forall x \exists y\, R(x,y)$ that isn't a model for $\exists y \forall x\, R(x,y)$.
- Prenex form of $(\exists x P(x)) \to ((\forall x Q(x)) \land P(y))$.`,
  must:[R`Model: $U$ with two elements and all values of $R$`,R`Prenex: $\exists x$ in the premise turned into $\forall x$`,R`The second $x$ renamed`],
  sol:R`**H:** $P(x) \lor \lnot P(x)$.
**Model:** $U = \{0, 1\}$, $R(u,v) = 1 \iff u = v$. Every $x$ has a $y$, namely itself. But no single $y$ equals both 0 and 1.
**Prenex:** $\lnot \exists x P(x) \lor (\forall x Q(x) \land P(y)) \equiv \forall x \lnot P(x) \lor \forall z (Q(z) \land P(y)) \equiv \forall x \forall z\, (\lnot P(x) \lor (Q(z) \land P(y)))$.`},
 {src:'Old exam · HS17 5e + new',min:12,q:R`Two short ones.
- Give a model for $(\exists x P(x)) \land (\exists x Q(x))$ that isn't a model for $\exists x (P(x) \land Q(x))$.
- Prenex form of $\lnot((\forall x P(x)) \land (\exists y\, Q(x,y)))$. Careful: one $x$ is bound, the other is free.`,
  must:[R`Model with two elements`,R`Bound $x$ renamed, free $x$ kept`,R`$\lnot \exists y$ became $\forall y$`],
  sol:R`**Model:** $U = \{0,1\}$, $P$ true only for 0, $Q$ true only for 1.
**Prenex:** $\lnot \forall x P(x) \lor \lnot \exists y Q(x,y) \equiv \exists z \lnot P(z) \lor \forall y \lnot Q(x,y) \equiv \exists z \forall y\, (\lnot P(z) \lor \lnot Q(x,y))$.`}]},

{s:'d',paper:'HS22',id:'d-sem',t:'Semantics proofs in predicate logic',
 ids:['6jFHVQc7fMGH7X8f'],
 rule:R`First line: "Let 𝒜 be suitable for both formulas with 𝒜(left) = 1." Turn ∀ into "for all u ∈ U: 𝒜[x→u](…)". Every case ends with "𝒜(right) = 1".`,
 redo:[['4e',R`$\mathcal{A}((F \mathbin{\Diamond} G)) = 1$ iff $\mathcal{A}(F) = 0$ or $\mathcal{A}(G) = 1$. Prove with the semantics only: $\forall x (F \mathbin{\Diamond} G) \models (\forall x F) \mathbin{\Diamond} (\forall x G)$.`]],
 start:R`Let $\mathcal{A}$ be suitable for both formulas with $\mathcal{A}(\forall x (F \mathbin{\Diamond} G)) = 1$. Then for all $u \in U$: $\mathcal{A}_{[x \to u]}(F \mathbin{\Diamond} G) = 1$.`,min:12,
 must:[R`$\mathcal{A}$ is introduced in the first line`,R`Case $\mathcal{A}(\forall x F) = 0$ uses the definition of ◇`,R`Both cases end with the value of the whole right side`],
 sol:R`Let $\mathcal{A}$ be suitable for both formulas with $\mathcal{A}(\forall x (F \mathbin{\Diamond} G)) = 1$. By the semantics of $\forall$ and ◇, for all $u \in U$: $\mathcal{A}_{[x \to u]}(F) = 0$ or $\mathcal{A}_{[x \to u]}(G) = 1$. (*)
**Case 1:** $\mathcal{A}(\forall x F) = 0$. By the definition of ◇, $\mathcal{A}((\forall x F) \mathbin{\Diamond} (\forall x G)) = 1$.
**Case 2:** $\mathcal{A}(\forall x F) = 1$. Then $\mathcal{A}_{[x \to u]}(F) = 1$ for all $u \in U$, so by (*) $\mathcal{A}_{[x \to u]}(G) = 1$ for all $u \in U$. That means $\mathcal{A}(\forall x G) = 1$, so by the definition of ◇, $\mathcal{A}((\forall x F) \mathbin{\Diamond} (\forall x G)) = 1$.
In both cases the right side is true, which proves the claim.`,
 twins:[
 {src:'Old exam · HS19 4a.6, as a proof',min:10,q:R`Prove, using only the definition of $\models$ and the semantics of predicate logic: for all formulas $F$ and $G$, $\forall x (F \land G) \models (\forall x F) \land (\forall x G)$.`,
  must:[R`$\mathcal{A}$ introduced`,R`"for all $u \in U$" before splitting the ∧`,R`Last line: $\mathcal{A}((\forall x F) \land (\forall x G)) = 1$`],
  sol:R`Let $\mathcal{A}$ be suitable for both formulas with $\mathcal{A}(\forall x (F \land G)) = 1$. Then for all $u \in U$: $\mathcal{A}_{[x \to u]}(F \land G) = 1$, so $\mathcal{A}_{[x \to u]}(F) = 1$ and $\mathcal{A}_{[x \to u]}(G) = 1$.
Since the first holds for all $u \in U$, $\mathcal{A}(\forall x F) = 1$. Since the second holds for all $u \in U$, $\mathcal{A}(\forall x G) = 1$. By the semantics of $\land$, $\mathcal{A}((\forall x F) \land (\forall x G)) = 1$.`},
 {src:'Old exam · HS19 4f (8 P)',min:15,q:R`Prove or disprove: for all formulas $F$ and $G$, $(\exists x F) \lor G \models \exists x (F \lor G)$. Careful: $x$ may be free in $G$.`,
  must:[R`Says "true" first`,R`Two cases`,R`In the case $\mathcal{A}(G) = 1$: which $u$ you take if $x$ is free in $G$`],
  sol:R`**True.** Let $\mathcal{A}$ be suitable for both formulas with $\mathcal{A}((\exists x F) \lor G) = 1$.
**Case 1:** $\mathcal{A}(\exists x F) = 1$. Then there is a $u \in U$ with $\mathcal{A}_{[x \to u]}(F) = 1$, so $\mathcal{A}_{[x \to u]}(F \lor G) = 1$, and $\mathcal{A}(\exists x (F \lor G)) = 1$.
**Case 2:** $\mathcal{A}(G) = 1$. If $x$ is free in $G$, let $u$ be the value that $\mathcal{A}$ gives to $x$. Then $\mathcal{A}_{[x \to u]}$ is the same as $\mathcal{A}$, so $\mathcal{A}_{[x \to u]}(G) = 1$. If $x$ isn't free in $G$, any $u \in U$ works, because the value of $G$ doesn't depend on $x$. Either way $\mathcal{A}_{[x \to u]}(F \lor G) = 1$, so $\mathcal{A}(\exists x (F \lor G)) = 1$.`}]},

{s:'d',paper:'HS22',id:'d-sets',t:'Set or pair, braces',
 ids:['6jFHVQHWjPgcMqwf','6jFHVQHhrc4JX7pf','6jFHVQJHWxQW68Hf'],
 rule:R`{ } = set, ( ) = pair, never equal. Simplify inside, **keep the outer braces**. Elements of P(A) are always sets.`,
 redo:[['1a.1',R`How many elements does $\{\{0,1\}, \{0\} \times \{1\}\} \times \{0\}$ have?`],['1a.2',R`List each element of $\{\varnothing, (0,1)\} \times \{\{0\} \cup \{1\}, \{1,0\}\}$ exactly once.`],['1a.4',R`Find a set $A$ with $A \cap \mathcal{P}(A) \ne \varnothing$.`]],
 start:R`1a.1: first work out $\{0\} \times \{1\}$ on its own.`,min:6,
 must:[R`1a.1: 2`,R`1a.2: $(\varnothing, \{0,1\})$ and $((0,1), \{0,1\})$`,R`1a.4: for example $A = \{\varnothing\}$`],
 sol:R`**1a.1** $\{0\} \times \{1\} = \{(0,1)\}$, a set with a pair in it. That's not $\{0,1\}$. So the left set has 2 elements, times 1 is 2.
**1a.2** $\{0\} \cup \{1\} = \{0,1\} = \{1,0\}$, so the right set is $\{\{0,1\}\}$ with **one** element. Two pairs: $(\varnothing, \{0,1\})$ and $((0,1), \{0,1\})$.
**1a.4** $A = \{\varnothing\}$: $\mathcal{P}(A) = \{\varnothing, \{\varnothing\}\}$, and $\varnothing$ is in both.`,
 twins:[
 {src:'Old exams · HS18, HS19, FS19 short questions',min:6,q:R`How many elements does each set have?`,
  fields:[[R`$\{1,2\} \times \{1, (2,3)\}$`,'num',['4']],[R`$\mathcal{P}(\varnothing) \setminus \varnothing$`,'num',['1']],[R`$\mathcal{P}(\{\{\varnothing\}, \varnothing\})$`,'num',['4']],[R`$\{(1,1), 1\} \times \{1\}$`,'num',['2']],[R`$\varnothing \cup \{\varnothing\} \cup \{\{\varnothing\}\}$`,'num',['2']]],
  sol:R`- $\{1,2\} \times \{1,(2,3)\}$: $2 \cdot 2 = 4$. $(2,3)$ is one element.
- $\mathcal{P}(\varnothing) = \{\varnothing\}$, and removing the elements of $\varnothing$ removes nothing: 1.
- Two elements, so $2^2 = 4$: $\varnothing, \{\varnothing\}, \{\{\varnothing\}\}, \{\{\varnothing\}, \varnothing\}$.
- $((1,1),1)$ and $(1,1)$: 2.
- $\{\varnothing, \{\varnothing\}\}$: 2.`},
 {src:'New task',min:6,q:R`How many elements does each set have?`,
  fields:[[R`$\{\varnothing, \{\varnothing\}\} \times \{0, \{0\}\}$`,'num',['4']],[R`$\mathcal{P}(\{1, \{1\}\})$`,'num',['4']],[R`$\{\{1,1\}, \{1\}\}$`,'num',['1']],[R`$\{1\} \times \{2\} \times \varnothing$`,'num',['0']],[R`$\{(1,2), (2,1), \{1,2\}, \{2,1\}\}$`,'num',['3']]],
  sol:R`- $2 \cdot 2 = 4$.
- $1$ and $\{1\}$ are different, so $2^2 = 4$.
- $\{1,1\} = \{1\}$, so 1.
- Anything times $\varnothing$ is empty: 0.
- $(1,2) \ne (2,1)$, but $\{1,2\} = \{2,1\}$: 3.`}]},

{s:'d',paper:'HS22',id:'d-check',t:'Check the short answer',
 ids:['6jFHVQJ5x3ghwWH7','6jFHVQGJCw2HQqG7'],
 rule:R`10-second check before moving on: a bound against **every** element of the set, a function on 0, 1, 2, 3 (and does it hit 1 and −2?).`,
 redo:[['1a.7',R`On $\mathbb{N}^2$ with $(a,b) \preceq (c,d) \iff a \le c \land b \le d$: least upper bound of $\{(3,8), (1,4), (2,9)\}$.`],['1a.8',R`Find a surjective function $f: \mathbb{N} \to \mathbb{Z}$.`]],
 start:R`1a.8: write down $f(0), f(1), f(2), f(3), f(4)$ first and make them $0, -1, 1, -2, 2$.`,min:6,
 must:[R`1a.7: $(3,9)$`,R`1a.8: hits 1 and $-2$`],
 sol:R`**1a.7** Largest first component 3, largest second component 9: $(3,9)$. Check: it's above $(3,8)$, $(1,4)$ and $(2,9)$.
**1a.8** $f(n) = n/2$ for even $n$ and $f(n) = -(n+1)/2$ for odd $n$. Values: $0, -1, 1, -2, 2, \dots$`,
 twins:[
 {src:'Old exam · HS19 1b + new',min:7,q:R`Bounds, then one function: find a bijection $f: \mathbb{Z} \to \mathbb{N}$ and check it on $-2, -1, 0, 1, 2$.
For pairs, $\preceq$ is componentwise. Enter $(a,b)$ as two numbers.`,
  fields:[[R`Least upper bound of $\{(2,7), (5,1), (4,4)\}$`,'text',['5 7']],[R`Greatest lower bound of the same set`,'text',['2 1']],[R`All lower bounds of $\{3, 9, 42\}$ in the poset $(\{1,2,3,4,9,42\}; \mid)$`,'set',['1 3']]],
  must:[R`$f$ has different values on $-2, -1, 0, 1, 2$ and doesn't skip a number`],
  sol:R`**Bounds.** $(5,7)$ and $(2,1)$. For $\mid$: 1 divides everything and 3 divides 3, 9 and 42. 2 doesn't divide 3.
**Function.** $f(z) = 2z$ for $z \ge 0$ and $f(z) = -2z - 1$ for $z < 0$. Values on $-2, -1, 0, 1, 2$: $3, 1, 0, 2, 4$.`},
 {src:'New task',min:7,q:R`Bounds, then one function: find $f: \mathbb{N} \to \mathbb{N}$ that is surjective but not injective, and check it on 0 to 4.
For pairs, $\preceq$ is componentwise. Enter $(a,b)$ as two numbers.`,
  fields:[[R`Least upper bound of $\{(0,3), (6,2)\}$`,'text',['6 3']],[R`Greatest lower bound of $\{12, 18, 30\}$ in $(\mathbb{N} \setminus \{0\}; \mid)$`,'num',['6']],[R`Least upper bound of $\{4, 6, 10\}$ in $(\mathbb{N} \setminus \{0\}; \mid)$`,'num',['60']]],
  must:[R`Two inputs with the same value named`,R`Why every number is hit`],
  sol:R`**Bounds.** $(6,3)$. For $\mid$ the greatest lower bound is the gcd, 6, and the least upper bound the lcm, 60.
**Function.** $f(n) = \lfloor n/2 \rfloor$. $f(0) = f(1) = 0$, so not injective. Every $m$ is hit by $2m$.`}]},

{s:'d',paper:'HS22',id:'d-pigeon',t:'Pigeonhole',
 ids:['6jFHVQHPM5p2pX87'],
 rule:R`Four lines: name the boxes, **count** the boxes, **count** the objects, "so two are in the same box, which means …". Check that a box with one element can't be the one.`,
 redo:[['1b',R`$S = \{1, \dots, 9\}$ and $A \subseteq S$ with $|A| = 6$. Prove that $A$ contains two distinct elements with sum 10.`]],
 start:R`Boxes: $\{1,9\}$, $\{2,8\}$, $\{3,7\}$, $\{4,6\}$, $\{5\}$. Together they contain all of $S$. How many boxes, how many objects?`,min:6,
 must:[R`All 5 boxes, including $\{5\}$`,R`5 boxes and 6 elements`,R`Why the shared box isn't $\{5\}$`],
 sol:R`Split $S$ into the 5 boxes $\{1,9\}$, $\{2,8\}$, $\{3,7\}$, $\{4,6\}$, $\{5\}$. Every element of $A$ is in exactly one of them. $A$ has 6 elements and there are 5 boxes, so by the pigeonhole principle two distinct elements $x, y \in A$ are in the same box. That box can't be $\{5\}$, because it holds only one element. So $x + y = 10$.`,
 twins:[
 {src:'Old exam · FS15 3b (2 P)',min:6,q:R`From $\{1, 3, 5, 7, 10, 11, 12, 13, 16, 18, 20, 22\}$, 7 different numbers are chosen. Prove that two of them have sum 23.`,
  must:[R`6 boxes, all listed, covering all 12 numbers`,R`7 numbers, 6 boxes, so two in one box`],
  sol:R`Boxes: $\{1,22\}$, $\{3,20\}$, $\{5,18\}$, $\{7,16\}$, $\{10,13\}$, $\{11,12\}$. These 6 boxes contain all 12 numbers, and the sum in each box is 23. 7 numbers are chosen, so by the pigeonhole principle two of them are in the same box. Their sum is 23.`},
 {src:'Old exam · FS19 5a (4 P)',min:10,q:R`In a group of $n \ge 2$ people, "knowing" is mutual and everyone knows themselves. Prove that two people know the same number of members of the group.`,
  must:[R`Boxes = possible numbers $1, \dots, n$`,R`Why 1 and $n$ can't both occur`,R`So at most $n - 1$ boxes for $n$ people`],
  sol:R`Everyone knows between 1 (only themselves) and $n$ (everybody) members. The values 1 and $n$ can't both occur: someone who knows all $n$ also knows the person who knows only themselves, and knowing is mutual. So at most $n - 1$ different values occur. There are $n$ people and at most $n-1$ values, so by the pigeonhole principle two people have the same value.`}]},

{s:'d',paper:'HS22',id:'d-rsa',t:'RSA',
 ids:['6jFHVQVphwWGH3X7'],
 rule:R`Decrypting needs d with e·d ≡ 1 mod φ(n). It exists exactly if **gcd(e, φ(n)) = 1**. Otherwise m ↦ mᵉ isn't injective on ℤ*ₙ.`,
 redo:[['2b',R`Alice chooses $e$ with $\gcd(e, \varphi(n)) > 1$. What's the problem with this variant of RSA?`]],
 start:R`What does Alice need to decrypt, and when does it exist?`,min:3,
 must:[R`No $d$ with $e \cdot d \equiv 1 \pmod{\varphi(n)}$`,R`So different messages can have the same ciphertext`],
 sol:R`Since $\gcd(e, \varphi(n)) > 1$, $e$ has no inverse modulo $\varphi(n)$, so there's no secret key $d$. The function $m \mapsto R_n(m^e)$ isn't injective on $\mathbb{Z}_n^*$: several messages have the same ciphertext, and Alice can't tell which one was meant.`,
 twins:[
 {src:'Old exam · HS18 2c (3 P) + new',min:6,q:R`Alice's public key is $(n, e) = (77, 7)$.`,
  fields:[[R`$\varphi(77)$`,'num',['60']],[R`Her secret key $d$ (smallest positive)`,'num',['43']],[R`Which of $e = 11, 13, 15, 17$ would not work?`,'set',['15']]],
  sol:R`$\varphi(77) = 6 \cdot 10 = 60$. $7d \equiv 1 \pmod{60}$: $7 \cdot 43 = 301 = 5 \cdot 60 + 1$, so $d = 43$. $\gcd(15, 60) = 15 > 1$, so $e = 15$ has no inverse. 11, 13 and 17 are coprime to 60.`},
 {src:'Old exam · FS14 6c (4 P)',min:8,q:R`Alice's public key is $(n, e) = (33, 7)$. Bob sends the ciphertext $c = 6$.`,
  fields:[[R`$\varphi(33)$`,'num',['20']],[R`The secret key $d$ (smallest positive)`,'num',['3']],[R`Bob's message $m$`,'num',['18']]],
  sol:R`$\varphi(33) = 2 \cdot 10 = 20$. $7 \cdot 3 = 21 \equiv 1 \pmod{20}$, so $d = 3$. $m = R_{33}(6^3) = R_{33}(216) = 216 - 6 \cdot 33 = 18$.`}]},

/* ===================== AuD · Mock ===================== */
{s:'a',paper:'Mock',id:'a-count',t:'Counting function calls',
 ids:['6jF6fgp6CWcHq5M7','6jF6fgqM3rXHvhH7'],
 rule:R`Write the sum before simplifying. An inner bound that contains i or j **stays in the sum**. Loops with i ← i + 2 or k ← 3k: list the first values, then write i in terms of the round number. Check with a small n.`,
 redo:[['S1a',R`Exact number of calls of $f$ as a sum, then Θ.
| for i ← 1, …, n do
|   for j ← i, …, n do
|     f()
|     for k ← 1, …, j do f()`],['S1b',R`Same question.
| i ← 1
| while i ≤ n do
|   for j ← 1, …, i³ + 10 do
|     k ← 1
|     while k ≤ n do f(); k ← 3k
|   i ← i + 2`]],
 start:R`S1a: for one fixed pair $(i,j)$ there is 1 call plus $j$ calls. S1b: $i$ takes the values 1, 3, 5, …, so $i = 2i' - 1$ in round $i'$.`,min:14,
 must:[R`S1a: $\sum_{i=1}^{n} \sum_{j=i}^{n} (1 + j)$ and $\Theta(n^3)$`,R`S1b: $\lceil n/2 \rceil$ rounds, inner bound $(2i'-1)^3 + 10$, and $\lfloor \log_3 n \rfloor + 1$ calls in the k-loop`,R`S1b: $\Theta(n^4 \log n)$`,R`One check with a small $n$`],
 sol:R`**S1a** $\displaystyle\sum_{i=1}^{n} \sum_{j=i}^{n} (1 + j)$. Each $j$ appears for $i = 1, \dots, j$, so this is $\sum_{j=1}^{n} j(1+j) = \frac{n(n+1)(n+2)}{3} = \Theta(n^3)$. Check $n = 2$: $(1+1) + (1+2) + (1+2) = 8 = \frac{2 \cdot 3 \cdot 4}{3}$.
**S1b** In round $i'$ we have $i = 2i' - 1$, for $i' = 1, \dots, \lceil n/2 \rceil$. The k-loop runs for $k = 1, 3, 9, \dots$, that's $\lfloor \log_3 n \rfloor + 1$ calls (for $n = 9$: 1, 3, 9, so 3). Together
$$\sum_{i'=1}^{\lceil n/2 \rceil} \ \sum_{j=1}^{(2i'-1)^3 + 10} (\lfloor \log_3 n \rfloor + 1).$$
The sum of the cubes is $\Theta(n^4)$, so $\Theta(n^4 \log n)$.`,
 twins:[
 {src:'New task',min:12,q:R`Write both sums on paper first, then fill in.
**(1)**
| for i ← 1, …, n do
|   for j ← 1, …, i do
|     f()
|     for k ← j, …, i do f()
**(2)**
| i ← 1
| while i ≤ n do
|   for j ← 1, …, i² do f()
|   i ← 2i`,
  fields:[[R`(1) Calls for $n = 4$`,'num',['30']],[R`(1) $\Theta(n^a)$ with $a =$`,'num',['3']],[R`(2) Calls for $n = 8$`,'num',['85']],[R`(2) $\Theta(n^a (\log n)^b)$: $a$ and $b$`,'text',['2 0']]],
  sol:R`**(1)** $\sum_{i=1}^{n} \sum_{j=1}^{i} (1 + (i - j + 1)) = \sum_{i=1}^{n} \left(i + \frac{i(i+1)}{2}\right) = \frac{n(n+1)(n+5)}{6} = \Theta(n^3)$. For $n = 4$: 30.
**(2)** In round $t = 0, 1, \dots, \lfloor \log_2 n \rfloor$ we have $i = 2^t$, so $\sum_t (2^t)^2 = \sum_t 4^t$. For $n = 8$: $1 + 4 + 16 + 64 = 85$. The last round dominates, about $n^2$ calls, so $\Theta(n^2)$ **without** a log.`},
 {src:'New task',min:12,q:R`Write both sums on paper first, then fill in.
**(1)**
| for i ← 1, …, n do
|   for j ← 1, …, n do
|     k ← 1
|     while k ≤ j do f(); k ← 2k
**(2)**
| i ← n
| while i ≥ 1 do
|   for j ← 1, …, i do f()
|   i ← ⌊i / 3⌋`,
  fields:[[R`(1) Calls for $n = 4$`,'num',['32']],[R`(1) $\Theta(n^a (\log n)^b)$: $a$ and $b$`,'text',['2 1']],[R`(2) Calls for $n = 9$`,'num',['13']],[R`(2) $\Theta(n^a (\log n)^b)$: $a$ and $b$`,'text',['1 0']]],
  sol:R`**(1)** $\sum_{i=1}^{n} \sum_{j=1}^{n} (\lfloor \log_2 j \rfloor + 1)$. For $n = 4$ the inner sum is $1 + 2 + 2 + 3 = 8$, times 4 is 32. For at least half of all $j$ the log is at least $\log_2 n - 1$, so $\Theta(n^2 \log n)$.
**(2)** $n + n/3 + n/9 + \dots \le \frac{3}{2} n$. For $n = 9$: $9 + 3 + 1 = 13$. $\Theta(n)$, no log.`}]},

{s:'a',paper:'Mock',id:'a-induction',t:'Induction',
 ids:['6jF6fgqf7CG6R2X7','6jF6fgvFW4jW5xV7','6jF729g2rmMpgwxf'],
 rule:R`IH: "The claim holds for **one** k ≥ 1." Step: start with the left side for k + 1, apply the IH once, end at the right side for k + 1. Never start from the claim.`,
 redo:[['T1',R`Prove by induction for every integer $n \ge 1$: $(2n)! \ge 2^n (n!)^2$.`]],
 start:R`Step: $(2(k+1))! = (2k+2)(2k+1) \cdot (2k)! \ge \dots$`,min:12,
 must:[R`Base case $n = 1$ calculated`,R`IH for one fixed $k \ge 1$, written out with $k$`,R`One chain from the left side to the right side, IH marked`,R`$(2k+2)(2k+1)$ is compared as a **factor**`],
 sol:R`**Base case** $n = 1$: $2! = 2 \ge 2^1 \cdot (1!)^2 = 2$.
**IH:** for some $k \ge 1$, $(2k)! \ge 2^k (k!)^2$.
**Step** $k \to k+1$:
$$(2k+2)! = (2k+2)(2k+1)(2k)! \overset{\text{IH}}{\ge} (2k+2)(2k+1) \cdot 2^k (k!)^2$$
$(2k+2)(2k+1) = 2(k+1)(2k+1) \ge 2(k+1)(k+1)$, because $2k + 1 \ge k + 1$. So
$$(2k+2)! \ge 2(k+1)^2 \cdot 2^k (k!)^2 = 2^{k+1} ((k+1)!)^2.$$`,
 twins:[
 {src:'New task',min:12,q:R`Prove by induction for every integer $n \ge 1$: $(2n)! \le 4^n (n!)^2$.`,
  must:[R`Base case: $2 \le 4$`,R`IH for one fixed $k$`,R`$(2k+2)(2k+1) \le (2k+2)^2 = 4(k+1)^2$`,R`One chain from left to right`],
  sol:R`**Base case** $n = 1$: $2! = 2 \le 4 = 4^1 (1!)^2$.
**IH:** for some $k \ge 1$, $(2k)! \le 4^k (k!)^2$.
**Step:** $(2k+2)! = (2k+2)(2k+1)(2k)! \le (2k+2)(2k+1) \cdot 4^k (k!)^2$ by the IH. Since $2k + 1 \le 2k + 2$, this is at most $(2k+2)^2 \cdot 4^k (k!)^2 = 4(k+1)^2 \cdot 4^k (k!)^2 = 4^{k+1} ((k+1)!)^2$.`},
 {src:'New task',min:12,q:R`Prove by induction for every integer $n \ge 1$: $\displaystyle\sum_{i=1}^{n} \frac{1}{\sqrt{i}} \ge \sqrt{n}$.`,
  must:[R`The sum for $k+1$ split into the sum for $k$ plus one term`,R`IH used once`,R`Chain ends at $\sqrt{k+1}$, and it never starts from there`],
  sol:R`**Base case** $n = 1$: $1 \ge 1$.
**IH:** for some $k \ge 1$, $\sum_{i=1}^{k} \frac{1}{\sqrt i} \ge \sqrt k$.
**Step:** $\displaystyle\sum_{i=1}^{k+1} \frac{1}{\sqrt i} = \sum_{i=1}^{k} \frac{1}{\sqrt i} + \frac{1}{\sqrt{k+1}} \ge \sqrt k + \frac{1}{\sqrt{k+1}} = \frac{\sqrt{k(k+1)} + 1}{\sqrt{k+1}} \ge \frac{k + 1}{\sqrt{k+1}} = \sqrt{k+1}$. The last ≥ uses $\sqrt{k(k+1)} \ge \sqrt{k^2} = k$.`}]},

{s:'a',paper:'Mock',id:'a-model',t:'Modelling as a graph',
 ids:['6jF6fgrXRrjHf4p7','6jF6fgwgVM6H36jf','6jF6fgwrRGJF8Fg7','6jF6fgwvP8jwh7gf'],
 rule:R`4 boxes: **1)** vertices + how many **2)** edges: from where to where, what one edge means, how many, weights **3)** algorithm + why its output answers the question **4)** runtime in the task's own n, with building the graph. "Order with conditions" = topological sort.`,
 redo:[['T2',R`$n \times n$ grid, all cells off. $A[i,j]$ is a set of directions. You may turn on $(i,j)$ only if every neighbour in a direction of $A[i,j]$ is already on. Find an order that turns on all cells (you may assume one exists). Graph, algorithm, how you get the solution, total runtime.`]],
 start:R`One vertex per cell, so $|V| = n^2$. An edge $u \to v$ should mean "$u$ has to be on before $v$".`,min:14,
 must:[R`$|V| = n^2$, not $n$`,R`Directed edge from the needed neighbour **to** $(i,j)$, no weights`,R`$|E| \le 4n^2$`,R`Topological sort, and the order itself is the sequence of moves`,R`$O(n^2)$ including building the graph`],
 sol:R`**1) Vertices:** one per cell $(i,j)$, so $|V| = n^2$.
**2) Edges:** directed, unweighted. For every cell $(i,j)$ and every direction in $A[i,j]$, an edge from the neighbour in that direction to $(i,j)$. $u \to v$ means "$u$ must be on before $v$". Each cell has at most 4 incoming edges, so $|E| \le 4n^2$.
**3) Algorithm:** topological sort. It exists, because a valid sequence exists by assumption, and that sequence is a topological order. The computed order is the sequence of moves: when we reach a cell, everything it needs is already on.
**4) Runtime:** building the graph looks at 4 directions per cell, $O(n^2)$. Topological sort takes $O(|V| + |E|) = O(n^2)$. Total $O(n^2)$, which is best possible, since the output has $n^2$ moves.`,
 twins:[
 {src:'New task',min:15,q:R`A maze is an $m \times n$ grid. Each cell is free or a wall, $(1,1)$ and $(m,n)$ are free. You can step up, down, left and right. Stepping onto a free cell costs nothing, stepping onto a wall cell means you break that wall. What is the smallest number of walls you have to break to get from $(1,1)$ to $(m,n)$? Model it as a graph and give an algorithm that is as fast as possible. Address all 4 boxes.`,
  must:[R`$|V| = mn$, $|E| \le 4mn$`,R`Directed, and the weight depends on the cell you step **onto**: 1 for a wall, 0 for free`,R`Dijkstra, because the weights differ and are ≥ 0`,R`$O(mn \log(mn))$, in $m$ and $n$`],
  sol:R`**1) Vertices:** one per cell, $|V| = mn$.
**2) Edges:** for every pair of neighbouring cells $u, v$ a directed edge $u \to v$ and one $v \to u$. The weight of $u \to v$ is 1 if $v$ is a wall and 0 if $v$ is free. $|E| \le 4mn$.
**3) Algorithm:** the length of a path is the number of walls broken on it. So we need the shortest path from $(1,1)$ to $(m,n)$. Weights are 0 or 1, so not all equal but never negative: Dijkstra from $(1,1)$. Answer: the distance of $(m,n)$.
**4) Runtime:** building the graph $O(mn)$, Dijkstra $O((|V| + |E|) \log |V|) = O(mn \log(mn))$. (BFS with a queue open at both ends even gives $O(mn)$, but that needs an extra argument.)`},
 {src:'New task',min:15,q:R`There are $n$ courses. For every course $c$ you get a list $P[c]$ of courses you must have finished in an earlier semester. All lists together have $k$ entries. You can take any number of courses per semester, and you may assume that it's possible to finish all of them. What is the smallest number of semesters? Address all 4 boxes.`,
  must:[R`$|V| = n$, $|E| = k$, edge from the required course to $c$`,R`Topological sort first, then one pass in that order`,R`Semester of $c$ = 1 + the largest semester among $P[c]$, and 1 if $P[c]$ is empty`,R`$O(n + k)$`],
  sol:R`**1) Vertices:** one per course, $|V| = n$.
**2) Edges:** directed $p \to c$ for every $p \in P[c]$, meaning "$p$ before $c$". Unweighted, $|E| = k$.
**3) Algorithm:** all courses can be finished, so there's no directed cycle and a topological order exists. Compute it, then go through the courses in that order: $s(c) = 1$ if $P[c]$ is empty, otherwise $s(c) = 1 + \max_{p \in P[c]} s(p)$. The order guarantees that all $s(p)$ are ready. $s(c)$ is the earliest possible semester for $c$. Answer: $\max_c s(c)$.
**4) Runtime:** building $O(n + k)$, topological sort $O(n + k)$, the pass looks at every edge once, $O(n + k)$. Total $O(n + k)$.`}]},

{s:'a',paper:'Mock',id:'a-inv',t:'Invariant proofs',
 ids:['6jF6fh2GhQjqFCQ7','6jF6fgxGGgF33727'],
 rule:R`Step: "Let INV(k) hold. In iteration k + 1 the algorithm …", one **case per if-branch**, each ending in INV(k + 1). End: plug in the last k and say why that is the claim, plus why it terminates.`,
 redo:[['T4b',R`Moves all zeros of $A[1..n]$ to the end. $A_0$ is the input.
| w ← 0
| for k ← 1 to n do
|   if A[k] ≠ 0 then
|     w ← w + 1
|     swap A[w] and A[k]
INV($k$), after the $k$-th iteration: **(1)** $A[1..w]$ consists exactly of the non-zero elements of $A_0[1..k]$ in their original order, **(2)** $A[w+1..k]$ contains only zeros, **(3)** $A[k+1..n] = A_0[k+1..n]$.
Prove: if INV($k$) holds for some $0 \le k \le n-1$, then INV($k+1$) holds.`],['T4c',R`Use INV($n$) to prove that the returned array has first all non-zero elements of $A_0$ in their original order, then only zeros.`]],
 start:R`Let $0 \le k \le n-1$ and let INV($k$) hold. Iteration $k+1$ looks at $A[k+1]$, and by (3) $A[k+1] = A_0[k+1]$. **Case 1:** $A[k+1] = 0$. …`,min:15,
 must:[R`INV($k$) as an assumption for an arbitrary $k$, and $A[k+1] = A_0[k+1]$ from (3)`,R`Case $A[k+1] = 0$: nothing changes, and all of (1), (2), (3) checked for $k+1$`,R`Case $A[k+1] \ne 0$: what the swap does, and (1), (2), (3) checked again`,R`Why position $k+1$ holds a zero after the swap (or $w = k$ and nothing moved)`,R`T4c: $k = n$ plugged into (1) and (2)`],
 sol:R`**T4b.** Let $0 \le k \le n-1$, let INV($k$) hold, and let $w$ be its value after iteration $k$. By (3), $A[k+1] = A_0[k+1]$.
**Case 1: $A[k+1] = 0$.** The algorithm changes nothing.
- (1) $A_0[1..k+1]$ has the same non-zero elements as $A_0[1..k]$, so $A[1..w]$ is still right.
- (2) $A[w+1..k]$ contains only zeros and $A[k+1] = 0$, so $A[w+1..k+1]$ contains only zeros.
- (3) $A[k+2..n]$ is unchanged.
**Case 2: $A[k+1] \ne 0$.** $w$ grows by 1, and $A[w+1]$ and $A[k+1]$ are swapped (with the old $w$).
- (1) $A[1..w]$ is unchanged, and $A[w+1]$ is now $A_0[k+1]$, the last non-zero element of $A_0[1..k+1]$. So the order is right.
- (2) We need zeros in $A[w+2..k+1]$. If $w = k$, this range is empty. If $w < k$, $A[w+1]$ was 0 by INV($k$), and that zero is now at position $k+1$. $A[w+2..k]$ is unchanged, so only zeros.
- (3) Only positions $w+1$ and $k+1$ changed, and both are at most $k+1$. So $A[k+2..n]$ is unchanged.
In both cases INV($k+1$) holds.
**T4c.** The loop ends after iteration $n$, so INV($n$) holds. By (1), $A[1..w]$ is exactly the non-zero elements of $A_0[1..n] = A_0$ in their original order. By (2), $A[w+1..n]$ contains only zeros. Together that's the whole array, which proves the claim.`,
 twins:[
 {src:'New task, same format as the mock',min:15,q:R`Input: an array $A[1..n]$ and a number $p$. $A_0$ is the input.
| w ← 0
| for k ← 1 to n do
|   if A[k] ≤ p then
|     w ← w + 1
|     swap A[w] and A[k]
| return A
INV($k$), after the $k$-th iteration: **(1)** all elements of $A[1..w]$ are $\le p$, **(2)** all elements of $A[w+1..k]$ are $> p$, **(3)** $A[k+1..n] = A_0[k+1..n]$.
- Prove INV(0).
- Prove: INV($k$) ⇒ INV($k+1$) for $0 \le k \le n-1$.
- What does INV($n$) say about the returned array?`,
  must:[R`INV(0): both ranges are empty and $A = A_0$`,R`Two cases, each with (1), (2) **and** (3)`,R`In the swap case: the element that lands on position $k+1$ is $> p$, or $w = k$`,R`End: first all elements $\le p$, then all elements $> p$`],
  sol:R`**INV(0).** $w = 0$, so $A[1..0]$ is empty and (1) and (2) hold. Nothing has changed yet, so (3) holds.
**Step.** Let INV($k$) hold and let $w$ be the value after iteration $k$.
**Case 1: $A[k+1] > p$.** Nothing changes. (1) stays true. (2) $A[w+1..k]$ is $> p$ and so is $A[k+1]$. (3) $A[k+2..n]$ is unchanged.
**Case 2: $A[k+1] \le p$.** $A[w+1]$ and $A[k+1]$ are swapped, and $w$ grows by 1.
- (1) $A[1..w]$ is unchanged, and the new $A[w+1]$ is $\le p$.
- (2) If $w = k$, the range $A[w+2..k+1]$ is empty. Otherwise the old $A[w+1]$ was $> p$ by INV($k$) and is now at position $k+1$, and $A[w+2..k]$ is unchanged.
- (3) Positions after $k+1$ weren't touched.
**End.** INV($n$): $A[1..w]$ has only elements $\le p$, and $A[w+1..n]$ only elements $> p$. So the array is split at $p$. (Swaps only move elements around, so none get lost.)`},
 {src:'New task',min:15,q:R`Input: an array $A[1..n]$ of numbers, $n \ge 1$.
| m ← A[1]; c ← 1
| for i ← 2, …, n do
|   if A[i] > m then m ← A[i]; c ← 1
|   else if A[i] = m then c ← c + 1
| return c
INV($k$): after the loop has handled $i = 2, \dots, k$, we have $m = \max(A[1], \dots, A[k])$, and $c$ is how often $m$ occurs in $A[1..k]$.
- Prove INV(1).
- Prove: if INV($k$) holds for some $1 \le k < n$, then INV($k+1$) holds.
- What does the algorithm return? Prove it with the invariant.`,
  must:[R`INV(1): before the loop, $m = A[1]$ and $c = 1$`,R`Three cases: $A[k+1] > m$, $= m$, $< m$`,R`Each case talks about $m$ **and** $c$`,R`INV($n$) plugged in: number of occurrences of the maximum`],
  sol:R`**INV(1).** Before the loop $m = A[1] = \max(A[1])$, and it occurs once in $A[1..1]$, so $c = 1$ is right.
**Step.** Let $1 \le k < n$ and let INV($k$) hold. Next, $i = k+1$.
- $A[k+1] > m$: the new maximum of $A[1..k+1]$ is $A[k+1]$. It's larger than everything before, so it occurs exactly once. The algorithm sets $m \leftarrow A[k+1]$, $c \leftarrow 1$.
- $A[k+1] = m$: the maximum stays $m$, with one more occurrence. The algorithm sets $c \leftarrow c + 1$.
- $A[k+1] < m$: maximum and count stay the same. The algorithm changes nothing.
In all three cases INV($k+1$) holds.
**End.** The loop ends after $i = n$, so the algorithm terminates and INV($n$) holds: $c$ is how often the maximum of the whole array occurs. That's what it returns.`},
 {src:'New task',min:15,q:R`$G = (V, E)$ is a directed graph with $n$ vertices and $s \in V$.
| S ← {s}
| repeat n − 1 times:
|   S ← S ∪ { v : there is an edge (u, v) ∈ E with u ∈ S }
| return S
INV($k$): after $k$ rounds, $S$ contains exactly the vertices that $s$ reaches with a path of at most $k$ edges.
- Prove INV(0).
- Prove INV($k$) ⇒ INV($k+1$).
- Conclude that the algorithm returns exactly the vertices reachable from $s$.`,
  must:[R`"Exactly" means two directions: everything in $S$ is reachable with ≤ $k+1$ edges, and everything reachable like that is in $S$`,R`Second direction: look at the **last edge** of the path`,R`End: a path without repeated vertices has at most $n - 1$ edges`],
  sol:R`**INV(0).** With 0 edges $s$ reaches only itself, and $S = \{s\}$.
**Step.** Let INV($k$) hold and look at round $k+1$.
- Every vertex in the new $S$ is reachable with at most $k+1$ edges: old vertices with at most $k$ by INV($k$). A new $v$ has an edge $(u,v)$ with $u$ in the old $S$, so at most $k$ edges to $u$ plus one.
- Every $v$ that is reachable with at most $k+1$ edges is in the new $S$: if at most $k$ edges are enough, $v$ was already in $S$, and nothing gets removed. Otherwise take a path with $k+1$ edges and its last edge $(u,v)$. $u$ is reachable with $k$ edges, so $u$ was in $S$ by INV($k$), and this round adds $v$.
**End.** After $n-1$ rounds INV($n-1$) holds. If $s$ reaches $v$ at all, then also with a path that repeats no vertex, and that has at most $n-1$ edges. So $S$ is exactly the set of reachable vertices.`}]},

{s:'a',paper:'Mock',id:'a-treedp',t:'DP on trees',
 ids:['6jF6fgxWQhQJR8cf','6jF6fh4Jq8mJMf37'],
 rule:R`**1)** One sentence: what is M[i]? **2)** Value at a leaf, from that sentence. **3)** Is child j still free to choose → **M[j]**. Is j forced → count j itself and go on with the **grandchildren's** M. No M[·] anywhere = no recursion. Order: children before parents.`,
 redo:[['T5a',R`$M[i]$ = size of a smallest vertex cover of the subtree $T_i$ (every edge needs at least one endpoint in the cover). Which vertices are the base cases, and what is $M$ there?`],['T5b',R`$A[i]$: $i$ is in the cover. $B[i]$: $i$ is not. $C(i)$ = children, $G(i)$ = grandchildren. $M[i] = \min\{A[i], B[i]\}$. Fill all six boxes (0 is allowed):
$$A[i] = \square + \sum_{j \in C(i)} \square + \sum_{j \in G(i)} \square$$
$$B[i] = \square + \sum_{j \in C(i)} \square + \sum_{j \in G(i)} \square$$`]],
 start:R`A subtree that is one single leaf has 1 vertex and 0 edges. How many vertices do you need to cover 0 edges?`,min:10,
 must:[R`T5a: all leaves, $M = 0$`,R`$A[i]$: $1$, $M[j]$, $0$`,R`$B[i]$: $|C(i)|$, $0$, $M[j]$`,R`Why $B$ jumps to the grandchildren: all children are forced into the cover`],
 sol:R`**T5a.** The base cases are the leaves. A leaf's subtree has no edges, so the empty set covers it: $M = 0$.
**T5b.**
$$A[i] = 1 + \sum_{j \in C(i)} M[j] + \sum_{j \in G(i)} 0$$
$i$ itself counts 1 and covers all edges to its children. So each child's subtree is free, and we take its best value $M[j]$.
$$B[i] = |C(i)| + \sum_{j \in C(i)} 0 + \sum_{j \in G(i)} M[j]$$
$i$ isn't in the cover, so every edge from $i$ to a child has to be covered by that child. All $|C(i)|$ children are forced in. They cover the edges to the grandchildren, so the grandchildren's subtrees are free: $M[j]$ for $j \in G(i)$.
**Check** with a root and two leaves: $A = 1 + 0 + 0 = 1$, $B = 2$, so $M = 1$. Right, the root alone covers both edges.
**T5c:** children before parents, for example 1, 4, 5, 3, 7, 2, 6.`,
 twins:[
 {src:'New task, same format as the mock',min:15,q:R`$T$ is a rooted tree. A set of vertices is **independent** if no edge has both endpoints in it. $M[i]$ = size of a **largest** independent set in the subtree $T_i$. $A[i]$: $i$ is in the set. $B[i]$: $i$ is not. $M[i] = \max\{A[i], B[i]\}$. Fill all six boxes on paper:
$$A[i] = \square + \sum_{j \in C(i)} \square + \sum_{j \in G(i)} \square$$
$$B[i] = \square + \sum_{j \in C(i)} \square + \sum_{j \in G(i)} \square$$
Then calculate $M$ for this tree: 6 has the children 2 and 7, 2 has the children 4, 5 and 3, and 3 has the child 1.`,
  fields:[[R`$M$ at a leaf`,'num',['1']],[R`$M[2]$`,'num',['3']],[R`$M[6]$`,'num',['4']]],
  must:[R`$A[i]$: $1$, $0$, $M[j]$`,R`$B[i]$: $0$, $M[j]$, $0$`,R`Every child calculated before its parent`],
  sol:R`**Leaf:** one vertex, no edges, so take it: $M = 1$.
**A:** $i$ is in the set, so no child may be. The grandchildren's subtrees are free: $A[i] = 1 + \sum_{j \in C(i)} 0 + \sum_{j \in G(i)} M[j]$.
**B:** $i$ isn't in the set, so every child's subtree is free: $B[i] = 0 + \sum_{j \in C(i)} M[j] + \sum_{j \in G(i)} 0$.
**Tree:** $M[1] = M[4] = M[5] = M[7] = 1$. $M[3] = \max\{1, 1\} = 1$. $M[2] = \max\{1 + M[1],\ M[4] + M[5] + M[3]\} = \max\{2, 3\} = 3$. $M[6] = \max\{1 + M[4] + M[5] + M[3],\ M[2] + M[7]\} = \max\{4, 4\} = 4$.`},
 {src:'New task',min:15,q:R`$T$ is a rooted tree, and every vertex $v$ has a value $x(v)$ that can be negative. Find the largest possible sum of the values of a connected, nonempty set of vertices. Use $S[v]$ = the largest sum of a connected set in the subtree of $v$ that **contains** $v$. Give the value at a leaf, the recursion, the order, the answer and the runtime.`,
  fields:[[R`Root value −1, two children with values 5 and −2, and the child −2 has one child with value 4. $S$ at the root`,'num',['6']],[R`The answer for this tree`,'num',['6']]],
  must:[R`Leaf: $S[v] = x(v)$, even if it's negative`,R`$S[v] = x(v) + \sum_c \max(0, S[c])$`,R`Answer is the maximum over **all** $v$, not only the root`,R`$O(n)$`],
  sol:R`**Leaf:** $S[v] = x(v)$, since $v$ has to be in the set.
**Recursion:** $v$ is in the set, and from each child we take its best part if it helps: $S[v] = x(v) + \sum_c \max(0, S[c])$.
**Order:** children before parents. **Answer:** $\max_v S[v]$, because the best set can have its top vertex anywhere. **Runtime:** $O(n)$.
**Example:** leaf 4: $S = 4$. Vertex −2: $-2 + 4 = 2$. Leaf 5: $S = 5$. Root: $-1 + 5 + 2 = 6$. The maximum of 4, 2, 5, 6 is 6.`}]},

{s:'a',paper:'Mock',id:'a-onot',t:'O-notation claims',
 ids:['6jF6fh4M6rphM977','6jF6fh59gMc4wf2f'],
 rule:R`Number **times** n in an exponent changes the base: 2^(5n) = 32^n. Number **plus** n is only a factor. Lower bound of a quotient = lower bound on top ÷ **upper** bound on the bottom.`,
 redo:[['M1 #3',R`True or false: $2^n = \Theta(2^{5n})$.`],['M1 #4',R`$a_n, b_n > 0$, $a_n \ge \Omega(3^n)$ and $b_n \le O(2^n)$. True or false: $\frac{a_n}{b_n} \ge \Omega((1.3)^n)$.`]],
 start:R`#3: write $2^{5n}$ as $(\dots)^n$. #4: write $a_n \ge c \cdot 3^n$ and $b_n \le d \cdot 2^n$ and divide.`,min:5,
 must:[R`#3: false, $2^{5n} = 32^n$`,R`#4: true, the quotient is at least $\frac{c}{d} \cdot 1.5^n$`],
 sol:R`**#3 False.** $2^{5n} = 32^n$, and $\frac{32^n}{2^n} = 16^n \to \infty$.
**#4 True.** For large $n$: $a_n \ge c \cdot 3^n$ and $b_n \le d \cdot 2^n$, so $\frac{a_n}{b_n} \ge \frac{c}{d} \cdot \left(\frac{3}{2}\right)^n \ge \frac{c}{d} \cdot 1.3^n$.`,
 twins:[
 {src:'New task',min:6,q:R`True or false? One line of reason for each on paper. All sequences are positive.`,
  tf:[[R`$3^{2n} \le O(3^n)$`,false,R`$3^{2n} = 9^n$ grows faster than any constant times $3^n$.`],[R`$3^{n+2} = \Theta(3^n)$`,true,R`$3^{n+2} = 9 \cdot 3^n$, only a constant factor.`],[R`$a_n \ge \Omega(n^3)$ and $b_n \le O(n^2)$ imply $\frac{a_n}{b_n} \ge \Omega(n)$`,true,R`Lower bound on top, upper bound on the bottom.`],[R`$a_n \le O(n^3)$ and $b_n \le O(n^2)$ imply $\frac{a_n}{b_n} \le O(n)$`,false,R`$b_n$ can be tiny: $a_n = n^3$, $b_n = 1$.`],[R`$\log_2(n^5) = \Theta(\log_2 n)$`,true,R`$\log_2(n^5) = 5 \log_2 n$.`]]},
 {src:'New task',min:6,q:R`True or false? One line of reason for each on paper. All sequences are positive.`,
  tf:[[R`$4^{n/2} = \Theta(2^n)$`,true,R`$4^{n/2} = 2^n$ exactly.`],[R`$2^n \ge \Omega(2^{n + \log_2 n})$`,false,R`$2^{n + \log_2 n} = n \cdot 2^n$, and $n$ isn't a constant.`],[R`$a_n \ge \Omega(4^n)$ and $b_n \le O(3^n)$ imply $\frac{a_n}{b_n} \ge \Omega((1.3)^n)$`,true,R`$\frac{4}{3} = 1.33\dots \ge 1.3$.`],[R`$a_n \ge \Omega(n^2)$ and $b_n \ge \Omega(n)$ imply $\frac{a_n}{b_n} \ge \Omega(n)$`,false,R`The lower bound on $b_n$ is useless here: $a_n = b_n = n^2$ gives 1.`],[R`$n^{1/3} \le O(n^{1/4} \log n)$`,false,R`$n^{1/3} / n^{1/4} = n^{1/12}$, and every power of $n$ beats $\log n$.`]]}]},

{s:'a',paper:'Mock',id:'a-poc',t:'Proof or counterexample',
 ids:['6jF6fh2qwh8Jc3C7','6jF6fh2vW2rcj2rf'],
 rule:R`Before ticking, underline the quantifier. A counterexample has to satisfy **every word** of the hypothesis (every pair, not one) and break the claim. Can't find one after 3 small graphs → try to prove it, start with degrees.`,
 redo:[['T3a',R`Two closed walks are equivalent if one is the other with a different start, possibly walked backwards. Claim: if a connected graph $G$ has a closed Eulerian walk, all its closed Eulerian walks are equivalent.`],['T3b',R`$G$ connected, $|V| \ge 3$, $|E| \ge 2$. Claim: if deleting **any** two distinct edges always leaves $G$ connected, then $|E| \ge \frac{3}{2}|V|$.`]],
 start:R`T3a: try two triangles that share one vertex. T3b: what happens if some vertex has degree at most 2?`,min:14,
 must:[R`T3a: false, with two concrete walks and why no shift or reversal turns one into the other`,R`T3b: true, every degree is at least 3, then the sum of the degrees`],
 sol:R`**T3a False.** Two triangles $a, b, c$ and $a, d, e$ that share $a$. $T = (a, b, c, a, d, e, a)$ and $T' = (a, b, c, a, e, d, a)$ are both closed Eulerian walks. A shift keeps the direction of both triangles, and walking backwards flips the direction of both. $T'$ goes through the first triangle the same way as $T$, but through the second one the other way round. So neither turns $T$ into $T'$.
**T3b True.** Suppose some vertex $v$ has $\deg(v) \le 2$. Delete all edges at $v$ (and any other edges, so that it's exactly two distinct ones, $|E| \ge 2$ allows that). Now $v$ is isolated, and since $|V| \ge 3$ the graph isn't connected. Contradiction to the hypothesis. So every vertex has degree at least 3, and $2|E| = \sum_v \deg(v) \ge 3|V|$.`,
 twins:[
 {src:'New task',min:12,q:R`Proof or counterexample? $G = (V, E)$ is undirected and connected with $|V| \ge 3$.
- **(1)** If deleting any single edge always leaves $G$ connected, then $|E| \ge |V|$.
- **(2)** If $|E| \ge |V|$, then deleting any single edge always leaves $G$ connected.`,
  must:[R`(1) true: no vertex of degree 1, then the sum of the degrees`,R`(2) false: one concrete graph with $|E| \ge |V|$ and the edge you delete`],
  sol:R`**(1) True.** Suppose some $v$ has degree at most 1. $G$ is connected with $|V| \ge 3$, so $\deg(v) = 1$. Deleting this edge isolates $v$, contradiction. So every degree is at least 2, and $2|E| = \sum_v \deg(v) \ge 2|V|$.
**(2) False.** A triangle $a, b, c$ plus a vertex $d$ with the edge $\{c, d\}$: connected, $|V| = 4$, $|E| = 4$. Deleting $\{c,d\}$ isolates $d$.`},
 {src:'New task',min:12,q:R`Proof or counterexample? Graphs are undirected.
- **(1)** If $G$ is connected and every vertex has even degree at least 2, then $G$ has a Hamiltonian cycle.
- **(2)** If $G$ has $n \ge 2$ vertices and at least $n$ edges, then $G$ contains a cycle.`,
  must:[R`(1) false: all degrees checked, and why there's no Hamiltonian cycle`,R`(2) true: works for graphs that aren't connected too`],
  sol:R`**(1) False.** Two triangles that share the vertex $a$: connected, degrees 4, 2, 2, 2, 2. A Hamiltonian cycle would have to go from one triangle to the other and back, and both times through $a$. But it may visit $a$ only once.
**(2) True.** Suppose $G$ has no cycle. Then each of its $c \ge 1$ connected components is a tree, and a tree with $n_i$ vertices has $n_i - 1$ edges. So $|E| = n - c \le n - 1$, contradiction to $|E| \ge n$.`}]},

{s:'a',paper:'Mock',id:'a-23',t:'2-3 tree: delete',
 ids:['6jF6fgqfPF5mHC3f'],
 rule:R`Keys are in the leaves, inner nodes hold separators. A node with c children has **c − 1** separators. Neighbour has 3 children → adopt one. Neighbour has 2 → merge and pull the separator down. Then check left ≤ s < right everywhere.`,
 redo:[['S2b',R`Delete 2 from this tree and fill in all separators.
^tree ["2, 4",[["1",["1","2"]],["3",["3","4"]],["5, 6",["5","6","7"]]]]`]],
 start:R`After removing the leaf 2, its parent has only one child. Its only direct neighbour has 2 children, so merge.`,min:7,
 must:[R`Merged node with the leaves 1, 3, 4 and **two** separators`,R`Root has 2 children, so **one** separator`,R`left ≤ s < right checked at every node`],
 sol:R`The parent of 1 has only one child left. Its neighbour has the leaves 3, 4 (two children), so the two nodes merge. The separator 2 from the root moves down between them.
^tree ["4",[["2, 3",["1","3","4"]],["5, 6",["5","6","7"]]]]
**About the deleted key:** 2 may stay as a separator. The Skript (5.3) says a separator can be a key, but doesn't have to be. $1 \le 2 < 3$ is fine. What isn't fine is a root with 2 children and 2 separators.`,
 note:R`Your log counts the leftover 2 as a mistake, but by the Skript that part is allowed.`,
 twins:[
 {src:'New task',min:9,q:R`Start with this tree. First delete **3**. Then delete **12** from the result.
^tree ["6",[["3",["3","6"]],["8, 10",["8","10","12"]]]]`,
  fields:[[R`After deleting 3: separator in the root`,'text',['8','9']],[R`After deleting 3: leaves under the left node`,'set',['6 8']],[R`After deleting 12 as well: separators in the root`,'text',['6 8','7 8','6 9','7 9']]],
  sol:R`**Delete 3:** the left node has only the leaf 6 left. Its neighbour has 3 children, so it adopts the 8. The 6 moves down from the root, the 8 moves up.
^tree ["8",[["6",["6","8"]],["10",["10","12"]]]]
**Delete 12:** the right node has only the leaf 10 left. Its neighbour has 2 children, so they merge, and the 8 moves down. The root has one child left and is removed. The tree is one level lower.
^tree ["6, 8",["6","8","10"]]`},
 {src:'New task',min:10,q:R`Delete **2**. The problem moves up one level.
^tree ["8",[["4",[["2",["2","4"]],["6",["6","8"]]]],["12",[["10",["10","12"]],["14",["14","16"]]]]]]`,
  fields:[[R`Separators in the new root`,'text',['8 12','9 12','8 13','9 13']],[R`Leaves under the leftmost inner node`,'set',['4 6 8']],[R`How many levels of inner nodes are left?`,'num',['2']]],
  sol:R`The parent of 4 has one child. Its neighbour has two (6, 8), so they merge, and the separator 4 moves down. Now the node above has only one child. Its neighbour (12) has two, so these merge as well, and the 8 moves down. The root has one child and is removed.
^tree ["8, 12",[["4, 6",["4","6","8"]],["10",["10","12"]],["14",["14","16"]]]]`}]},

{s:'a',paper:'Mock',id:'a-mst',t:'MST: arguing with cut and cycle',
 ids:['6jF6fgmprMw5MQff'],
 rule:R`Not in the MST: **name the cycle**, list its weights, "e is strictly the most expensive edge on it" (Kreisregel 12.9). In the MST: **name S**, "e is the cheapest edge leaving S" (Schnittregel 12.8).`,
 redo:[['S4b',R`Draw the graph first: an outer square $a, b, d, c$ and an inner square $e, f, h, g$.
Outer: ab 4 · bd 12 · dc 12 · ca 6
Inner: ef 1 · fh 11 · hg 8 · ge 6
Between: ae 5 · bf 2 · cg 6 · dh 9
Is there a minimum spanning tree that contains $\{f, h\}$? If yes, draw it. If no, give an argument.`]],
 start:R`No. The edge $\{f, h\}$ is on the cycle $f, e, g, h, f$ with the weights …`,min:6,
 must:[R`The cycle $f, e, g, h, f$, vertex by vertex`,R`Its weights 1, 6, 8, 11`,R`"$\{f,h\}$ is **strictly** the most expensive edge on it", then the name of the rule`],
 sol:R`**No.** $\{f,h\}$ is on the cycle $(f, e, g, h, f)$ with the weights 1, 6, 8 and 11. With 11 it's strictly the most expensive edge of this cycle. By the Kreisregel (Theorem 12.9), it's in no minimum spanning tree.
**The same without the rule:** suppose an MST contains $\{f,h\}$. Remove it, and the tree splits into two parts, one with $f$ and one with $h$. The rest of the cycle, $f, e, g, h$, connects the two parts again through one of its edges, which costs at most 8. That gives a spanning tree that is cheaper by at least 3. Contradiction.
"Strictly" matters here, because the graph has equal weights (three times 6, twice 12).`,
 twins:[
 {src:'New task',min:10,q:R`Draw the graph with the vertices $a, b, c, d, e$ and the edges
ab 4 · ae 5 · be 9 · bc 7 · cd 3 · de 6 · bd 8
- Show with a cycle that $\{b,e\}$ isn't in the MST.
- Show with a set $S$ that $\{c,d\}$ is in the MST.`,
  fields:[[R`Weight of the MST`,'num',['18']],[R`Is $\{b,c\}$ in the MST? (yes / no)`,'text',['no']]],
  must:[R`Cycle $a, b, e$ with 4, 5, 9`,R`$S = \{c\}$: leaving edges 7 and 3`],
  sol:R`**{b,e}:** the cycle $(a, b, e, a)$ has the weights 4, 9, 5. $\{b,e\}$ is strictly the most expensive, so by the Kreisregel it isn't in the MST.
**{c,d}:** $S = \{c\}$. The edges leaving $S$ are $bc$ (7) and $cd$ (3). $cd$ is the cheapest, so by the Schnittregel it's in the MST.
**MST:** Kruskal takes 3, 4, 5, 6: $cd, ab, ae, de$, weight 18. $\{b,c\}$ is the most expensive edge (7) on the cycle $(a, b, c, d, e, a)$ with 4, 7, 3, 6, 5, so no.`},
 {src:'New task',min:10,q:R`$G$ is undirected and connected with pairwise distinct edge weights. Prove both, naming the rule you use.
- Let $e$ be the most expensive edge of the whole graph. If $e$ is on some cycle, it isn't in the MST.
- For every vertex $v$, the cheapest edge at $v$ is in the MST.`,
  must:[R`First: the cycle gets a name, and why $e$ is the most expensive edge **on it**`,R`Second: $S = \{v\}$ and which edges leave $S$`],
  sol:R`**First.** Let $C$ be a cycle that contains $e$. $e$ is the most expensive edge of $G$ and the weights are distinct, so it's also strictly the most expensive edge of $C$. By the Kreisregel (Theorem 12.9), $e$ isn't in the MST.
**Second.** Let $v \in V$ and $S = \{v\}$. The edges leaving $S$ are exactly the edges at $v$. The cheapest of them is in the MST by the Schnittregel (Theorem 12.8).`}]},

{s:'a',paper:'Mock',id:'a-algo',t:'Which algorithm, how fast',
 ids:['6jF6fh4Cr2PrqqH7','6jF6fh5W56QHGwxf','6jF6fh8xHrvMW437'],
 rule:R`"Can it be done in …?" → look for the simplest algorithm first. Unweighted → **BFS**. InsertionSort: O(n log n) comparisons, plus one swap for every pair in the wrong order, so count those pairs.`,
 redo:[['M2 #1',R`True or false: in a max-heap with $n$ elements, you can find the $i$-th largest element in $O(i \log n)$. You may change the heap.`],['M2 #2',R`$m = \lceil \log_2 \log_2 n \rceil$, $n \ge 27$. True or false: InsertionSort needs at most $O(n \log n)$ for $[m-1, m-2, \dots, 1, m, m+1, \dots, n]$.`],['P3',R`Erdős number: $n$ authors, papers with $k$ authorships in total. Which graph and which algorithm give $O(n + k)$, and how do you read off the answer?`]],
 start:R`#2: how many pairs are in the wrong order? Only the first $m-1$ numbers matter.`,min:6,
 must:[R`#1: true, extractMax $i$ times`,R`#2: true, fewer than $m^2$ wrong pairs`,R`P3: vertices for authors **and** papers, BFS, distance ÷ 2`],
 sol:R`**#1 True.** Call extractMax $i$ times, $O(\log n)$ each. The $i$-th result is the answer.
**#2 True.** Only pairs among the first $m - 1$ numbers are in the wrong order, fewer than $m^2 = O((\log\log n)^2)$. So there are hardly any swaps, and the comparisons are $O(n \log n)$ anyway.
**P3** One vertex per author and one per paper, an edge between an author and each of their papers. That's $k$ edges, and at most $k$ papers. BFS from author 0. Two co-authors are 2 edges apart, so the Erdős number is the distance divided by 2, or −1 if the vertex isn't reached. $O(n + k)$. Dijkstra on the same graph is correct too, but has an extra log factor, and there are no weights to justify it.`,
 note:R`Your log says InsertionSort is Θ(n + wrong pairs). The Skript's version (3.3) uses binary search, so it's O(n log n) comparisons plus the swaps.`,
 twins:[
 {src:'New task',min:7,q:R`True or false? One line of reason for each on paper.`,
  tf:[[R`In a max-heap with $n \ge 3$ elements, the second largest element can be found in $O(1)$.`,true,R`It's one of the two children of the root.`],[R`In an undirected graph without weights, the shortest paths from $s$ to all vertices can be found in $O(|V| + |E|)$.`,true,R`BFS.`],[R`For $[2, 1, 4, 3, 6, 5, \dots, n, n-1]$ ($n$ even), InsertionSort makes only $O(n)$ swaps.`,true,R`Exactly $n/2$ pairs are in the wrong order.`],[R`In a max-heap with $n$ elements, the smallest element can be found in $O(\log n)$.`,false,R`It can be any of the about $n/2$ leaves, and all of them have to be checked.`],[R`A comparison-based algorithm can always output the elements of a max-heap in sorted order in $O(n)$.`,false,R`Heapify takes $O(n)$, so this would sort any array in $O(n)$. Impossible, sorting needs $\Omega(n \log n)$ comparisons.`]]},
 {src:'New task',min:7,q:R`True or false? One line of reason for each on paper.`,
  tf:[[R`The $i$ largest of $n$ unsorted numbers can be found in $O(n + i \log n)$.`,true,R`Heapify in $O(n)$, then extractMax $i$ times.`],[R`For $[2, 3, \dots, n, 1]$, InsertionSort makes only $O(n)$ swaps.`,true,R`Only the pairs with the 1 are wrong, that's $n - 1$.`],[R`For $[\frac{n}{2}+1, \dots, n, 1, \dots, \frac{n}{2}]$, InsertionSort makes only $O(n)$ swaps.`,false,R`Every large number is in front of every small one: $\frac{n}{2} \cdot \frac{n}{2} = \Theta(n^2)$ wrong pairs.`],[R`If all edge weights are 7, BFS finds the shortest paths.`,true,R`Fewest edges = smallest weight. Multiply the BFS distance by 7.`],[R`If all edge weights are 1 or 2, plain BFS on the graph finds the shortest paths.`,false,R`A path with 2 edges of weight 2 costs 4, one with 3 edges of weight 1 costs 3.`]]}]}
];
})();
