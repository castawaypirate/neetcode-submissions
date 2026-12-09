class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let punctuationless = s.replaceAll(/[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]/g,"");
        let spaceless = punctuationless.replaceAll(" ",""); 
        let final = spaceless.toLowerCase();

        let i=0;
        let j=final.length-1;

        while (i<j) {
            if (final[i]!==final[j]) {
                return false;
            }
            i++;
            j--;
        }
        return true;
    }
}
