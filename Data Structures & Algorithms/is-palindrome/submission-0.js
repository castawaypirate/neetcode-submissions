class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let noSpaces = s.replaceAll(" ", "");
        let noPunctuation = noSpaces.replaceAll(/[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]/g, '');
        let lowercased = noPunctuation.toLowerCase(); 
        let reversed = "";

        for (let i = lowercased.length-1; i>=0; i--) {
            reversed += lowercased[i];
        }

        if (lowercased === reversed) {
            return true;
        }
        return false;
    }
}
