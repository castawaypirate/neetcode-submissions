class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) 
            return false;

        let sArray = s.split("").sort();
        let tArray = t.split("").sort();
        if (sArray.toString() === tArray.toString())
            return true;
            
        return false;
    }

}
