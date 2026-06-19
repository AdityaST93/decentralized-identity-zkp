pragma circom 2.0.0;

// Proves knowledge of a private `age` and outputs whether age >= threshold,
// WITHOUT revealing the actual age. `valid` and `threshold` are public.
// Self-contained (no circomlib) so it is easy to build for the prototype.
template AgeProof(n) {
    signal input age;        // private
    signal input threshold;  // public (e.g. 18)
    signal output valid;     // public: 1 if age >= threshold, else 0

    // sum = age + 2^n - threshold. For age,threshold in [0, 2^n) this fits
    // in n+1 bits, and bit n is 1 exactly when age >= threshold.
    signal sum;
    sum <== age + (1 << n) - threshold;

    // Decompose sum into n+1 bits and force the reconstruction to match.
    signal bits[n + 1];
    var acc = 0;
    for (var i = 0; i <= n; i++) {
        bits[i] <-- (sum >> i) & 1;
        bits[i] * (bits[i] - 1) === 0; // each value is a real bit
        acc += bits[i] * (1 << i);
    }
    sum === acc;

    valid <== bits[n];
}

component main { public [threshold] } = AgeProof(8);
