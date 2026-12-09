class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let m = {
            ")": "(",
            "]": "[",
            "}": "{"
        }
        let l = [];
    
        for (let c of s) {
            if (l.length === 0 ) {
                l.push(c)
            } else {
                if (l[l.length-1] === m[c]) {
                l.pop();
                } else {
                    l.push(c);
                }
           }

        }

        if (l.length) return false;
    
        return true;
    }
}
