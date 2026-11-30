class Solution {
        groupAnagrams(strs) {
                const groups = new Map();
                        const count = new Array(26).fill(0);

                                for (let i = 0; i < strs.length; i++) {
                                            const word = strs[i];

                                                        count.fill(0);

                                                                    for (let j = 0; j < word.length; j++) {
                                                                                    count[word.charCodeAt(j) - 97]++;
                                                                                                }

                                                                                                            const key = count.join(",");

                                                                                                                        if (!groups.has(key)) {
                                                                                                                                        groups.set(key, []);
                                                                                                                                                    }

                                                                                                                                                                groups.get(key).push(word);
                                                                                                                                                                        }

                                                                                                                                                                                return Array.from(groups.values());
                                                                                                                                                                                    }
                                                                                                                                                                                    }
