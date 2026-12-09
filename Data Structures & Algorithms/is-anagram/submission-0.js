class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length===t.length) {
            let x = {};
            let y = {};
            for (let i=0;i<s.length;i++) {
                if (x[s[i]]) {
                    x[s[i]] += 1;
                } else {
                    x[s[i]] = 1;
                }
                if (y[t[i]]) {
                    y[t[i]] +=1;
                } else {
                    y[t[i]] = 1;
                }
            }
            for (let l in x) {
                if (!(y[l] && x[l]===y[l])) {
                    return false;
                }
            }
            return true;
        }
        return false;
    }
}
