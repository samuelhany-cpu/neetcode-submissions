class Solution {
        groupAnagrams(strs) {
                const groups = {};

                        for (let i = 0; i < strs.length; i++) {
                                    const word = strs[i];
                                                const count = new Array(26).fill(0);

                                                            for (let j = 0; j < word.length; j++) {
                                                                            const char = word[j];
                                                                                            const index = char.charCodeAt(0) - 97;

                                                                                                            count[index]++;
                                                                                                                        }

                                                                                                                                    const key = count.join(",");

                                                                                                                                                if (!groups[key]) {
                                                                                                                                                                groups[key] = [];
                                                                                                                                                                            }

                                                                                                                                                                                        groups[key].push(word);
                                                                                                                                                                                                }

                                                                                                                                                                                                        return Object.values(groups);
                                                                                                                                                                                                            }
                                                                                                                                                                                      }
