const phases = [
  {
    "title": "First wins",
    "topic": "Input and conditions",
    "items": [
      {
        "name": "Add Two Numbers",
        "url": "https://www.codechef.com/problems/FLOW001",
        "source": "CodeChef",
        "brief": "Read two integers and print their sum.",
        "code": "cout << a + b;",
        "topics": "Addition"
      },
      {
        "name": "Find Remainder",
        "url": "https://www.codechef.com/problems/FLOW002",
        "source": "CodeChef",
        "brief": "Return the remainder after integer division.",
        "code": "cout << a % b;",
        "topics": "Modulo"
      },
      {
        "name": "Watermelon",
        "url": "https://codeforces.com/problemset/problem/4/A",
        "source": "Codeforces",
        "brief": "Split a weight into two positive even parts.",
        "code": "bool even = w % 2 == 0;",
        "topics": "Parity"
      },
      {
        "name": "Domino piling",
        "url": "https://codeforces.com/problemset/problem/50/A",
        "source": "Codeforces",
        "brief": "Fit as many dominoes as possible on a board.",
        "code": "long long area = 1LL * n * m;",
        "topics": "Area and integer division"
      },
      {
        "name": "Bit++",
        "url": "https://codeforces.com/problemset/problem/282/A",
        "source": "Codeforces",
        "brief": "Apply each increment or decrement to one variable.",
        "code": "x += op[1] == '+' ? 1 : -1;",
        "topics": "Increment and decrement"
      },
      {
        "name": "Team",
        "url": "https://codeforces.com/problemset/problem/231/A",
        "source": "Codeforces",
        "brief": "Count problems that at least two friends can solve.",
        "code": "if (a+b+c >= 2) ++solved;",
        "topics": "Boolean sums"
      },
      {
        "name": "Mahasena",
        "url": "https://www.codechef.com/problems/AMR15A",
        "source": "CodeChef",
        "brief": "Compare counts of even and odd weapon numbers.",
        "code": "even += (x%2 == 0);",
        "topics": "Parity counters"
      },
      {
        "name": "Bear and Big Brother",
        "url": "https://codeforces.com/problemset/problem/791/A",
        "source": "Codeforces",
        "brief": "Find when one bear first outweighs another.",
        "code": "a *= 3; b *= 2;",
        "topics": "Growth loop"
      },
      {
        "name": "Elephant",
        "url": "https://codeforces.com/problemset/problem/617/A",
        "source": "Codeforces",
        "brief": "Minimize steps of length one through five.",
        "code": "int steps = (x+4)/5;",
        "topics": "Ceiling division"
      },
      {
        "name": "Soldier and Bananas",
        "url": "https://codeforces.com/problemset/problem/546/A",
        "source": "Codeforces",
        "brief": "Calculate the shortfall for increasingly expensive bananas.",
        "code": "long long cost = 1LL*k*w*(w+1)/2;",
        "topics": "Arithmetic series"
      }
    ]
  },
  {
    "title": "Loops and counters",
    "topic": "State and accumulation",
    "items": [
      {
        "name": "Wrong Subtraction",
        "url": "https://codeforces.com/problemset/problem/977/A",
        "source": "Codeforces",
        "brief": "Repeatedly remove a trailing zero or subtract one.",
        "code": "if (n%10) --n; else n /= 10;",
        "topics": "Digit operations"
      },
      {
        "name": "Drinks",
        "url": "https://codeforces.com/problemset/problem/200/B",
        "source": "Codeforces",
        "brief": "Average the juice percentages across drinks.",
        "code": "double average = double(total)/n;",
        "topics": "Averages"
      },
      {
        "name": "Tram",
        "url": "https://codeforces.com/problemset/problem/116/A",
        "source": "Codeforces",
        "brief": "Track peak occupancy as passengers enter and leave.",
        "code": "peak = max(peak, inside);",
        "topics": "Running maximum"
      },
      {
        "name": "Police Recruits",
        "url": "https://codeforces.com/problemset/problem/427/A",
        "source": "Codeforces",
        "brief": "Count crimes that occur without a free officer.",
        "code": "if (officers > 0) --officers;",
        "topics": "Resource simulation"
      },
      {
        "name": "I_love_%username%",
        "url": "https://codeforces.com/problemset/problem/155/A",
        "source": "Codeforces",
        "brief": "Count new best and worst scores after the first game.",
        "code": "best = max(best, score);",
        "topics": "Record tracking"
      },
      {
        "name": "Weird Algorithm",
        "url": "https://cses.fi/problemset/task/1068/",
        "source": "CSES",
        "brief": "Generate a sequence using separate odd and even rules.",
        "code": "n = n%2 ? 3*n+1 : n/2;",
        "topics": "Collatz sequence"
      },
      {
        "name": "Sum of Digits",
        "url": "https://www.codechef.com/problems/FLOW006",
        "source": "CodeChef",
        "brief": "Sum the digits of each input number.",
        "code": "sum += n%10; n /= 10;",
        "topics": "Digit extraction"
      },
      {
        "name": "Reverse The Number",
        "url": "https://www.codechef.com/problems/FLOW007",
        "source": "CodeChef",
        "brief": "Reverse the decimal digits and drop leading zeros.",
        "code": "rev = rev*10+n%10; n /= 10;",
        "topics": "Decimal reconstruction"
      },
      {
        "name": "Next Round",
        "url": "https://codeforces.com/problemset/problem/158/A",
        "source": "Codeforces",
        "brief": "Count positive scores that reach the qualifying cutoff.",
        "code": "if (x>0 && x>=scores[k-1]) ++count;",
        "topics": "Cutoffs and ties"
      },
      {
        "name": "Missing Number",
        "url": "https://cses.fi/problemset/task/1083/",
        "source": "CSES",
        "brief": "Recover a missing integer from a nearly complete range.",
        "code": "long long sum = 1LL*n*(n+1)/2;",
        "topics": "Arithmetic series"
      }
    ]
  },
  {
    "title": "Strings and streaks",
    "topic": "String traversal",
    "items": [
      {
        "name": "Way Too Long Words",
        "url": "https://codeforces.com/problemset/problem/71/A",
        "source": "Codeforces",
        "brief": "Abbreviate words longer than ten characters using the first letter, interior length and last letter.",
        "code": "cout << s.front() << s.size()-2 << s.back();",
        "topics": "String length and indexing"
      },
      {
        "name": "Word",
        "url": "https://codeforces.com/problemset/problem/59/A",
        "source": "Codeforces",
        "brief": "Choose a uniform letter case with the fewest changes. Break ties in favor of lowercase.",
        "code": "int lower = std::tolower(static_cast<unsigned char>(c));",
        "topics": "Character classification"
      },
      {
        "name": "Petya and Strings",
        "url": "https://codeforces.com/problemset/problem/112/A",
        "source": "Codeforces",
        "brief": "Compare two words lexicographically while ignoring case.",
        "code": "a.compare(b)",
        "topics": "Case folding and comparison"
      },
      {
        "name": "Translation",
        "url": "https://codeforces.com/problemset/problem/41/A",
        "source": "Codeforces",
        "brief": "Decide whether one word is the reverse of the other.",
        "code": "std::reverse(s.begin(), s.end());",
        "topics": "Reversal"
      },
      {
        "name": "Anton and Danik",
        "url": "https://codeforces.com/problemset/problem/734/A",
        "source": "Codeforces",
        "brief": "Count wins for two players and report the winner or a tie.",
        "code": "std::count(s.begin(), s.end(), 'A')",
        "topics": "Character frequency"
      },
      {
        "name": "Stones on the Table",
        "url": "https://codeforces.com/problemset/problem/266/A",
        "source": "Codeforces",
        "brief": "Count removals needed to separate identical neighboring stones.",
        "code": "if (i && s[i] == s[i-1]) ++removed;",
        "topics": "Adjacent comparisons"
      },
      {
        "name": "Magnets",
        "url": "https://codeforces.com/problemset/problem/344/A",
        "source": "Codeforces",
        "brief": "Count groups of magnets by detecting changes in orientation.",
        "code": "if (current != previous) ++groups;",
        "topics": "Run boundaries"
      },
      {
        "name": "Repetitions",
        "url": "https://cses.fi/problemset/task/1069/",
        "source": "CSES",
        "brief": "Find the longest uninterrupted run of one DNA base.",
        "code": "best = std::max(best, run);",
        "topics": "Longest run"
      },
      {
        "name": "CodeChef Streak",
        "url": "https://www.codechef.com/problems/CS2023_STK",
        "source": "CodeChef",
        "brief": "Compare two users by their longest runs of days with a positive problem count.",
        "code": "run = x > 0 ? run + 1 : 0;",
        "topics": "Streak counters"
      },
      {
        "name": "Case of the Zeros and Ones",
        "url": "https://codeforces.com/problemset/problem/556/A",
        "source": "Codeforces",
        "brief": "Find the remaining length after repeatedly removing adjacent unequal bits.",
        "code": "std::abs(zeros - ones)",
        "topics": "Cancellation and frequency"
      }
    ]
  },
  {
    "title": "Indexing and frequency",
    "topic": "Frequency tables",
    "items": [
      {
        "name": "Boy or Girl",
        "url": "https://codeforces.com/problemset/problem/236/A",
        "source": "Codeforces",
        "brief": "Use the parity of the distinct letter count.",
        "code": "set<char> letters(s.begin(),s.end());",
        "topics": "Distinct characters"
      },
      {
        "name": "Anton and Letters",
        "url": "https://codeforces.com/problemset/problem/443/A",
        "source": "Codeforces",
        "brief": "Count different letters inside braces.",
        "code": "if (c >= 'a' && c <= 'z') seen.insert(c);",
        "topics": "Parsing and sets"
      },
      {
        "name": "Is your horseshoe on the other hoof?",
        "url": "https://codeforces.com/problemset/problem/228/A",
        "source": "Codeforces",
        "brief": "Find how many duplicate horseshoes need replacing.",
        "code": "set<int> colors; colors.insert(x);",
        "topics": "Set cardinality"
      },
      {
        "name": "Pangram",
        "url": "https://codeforces.com/problemset/problem/520/A",
        "source": "Codeforces",
        "brief": "Check whether every letter occurs regardless of case.",
        "code": "seen[tolower((unsigned char)c)-'a'] = true;",
        "topics": "Case folding"
      },
      {
        "name": "I Wanna Be the Guy",
        "url": "https://codeforces.com/problemset/problem/469/A",
        "source": "Codeforces",
        "brief": "Combine the levels two players can finish.",
        "code": "vector<bool> seen(n+1); seen[x] = true;",
        "topics": "Set union"
      },
      {
        "name": "Amusing Joke",
        "url": "https://codeforces.com/problemset/problem/141/A",
        "source": "Codeforces",
        "brief": "Check whether the available letters exactly match two names.",
        "code": "++freq[c-'A'];",
        "topics": "Letter frequencies"
      },
      {
        "name": "Spy Detected!",
        "url": "https://codeforces.com/problemset/problem/1512/A",
        "source": "Codeforces",
        "brief": "Locate the element whose value occurs once.",
        "code": "if (freq[a[i]] == 1) cout << i+1;",
        "topics": "Frequency table"
      },
      {
        "name": "IQ test",
        "url": "https://codeforces.com/problemset/problem/25/A",
        "source": "Codeforces",
        "brief": "Report the position of the number with unusual parity.",
        "code": "pos[a[i]%2] = i+1;",
        "topics": "Parity outlier"
      },
      {
        "name": "Presents",
        "url": "https://codeforces.com/problemset/problem/136/A",
        "source": "Codeforces",
        "brief": "Invert the giver to recipient mapping.",
        "code": "giver[recipient] = i;",
        "topics": "Inverse permutation"
      },
      {
        "name": "Team Olympiad",
        "url": "https://codeforces.com/problemset/problem/490/A",
        "source": "Codeforces",
        "brief": "Form teams with one member of each skill.",
        "code": "group[skill].push_back(i);",
        "topics": "Grouping by index"
      }
    ]
  },
  {
    "title": "Simple simulations",
    "topic": "State transitions",
    "items": [
      {
        "name": "ATM Machine",
        "url": "https://www.codechef.com/problems/ATM2",
        "source": "CodeChef",
        "brief": "Process withdrawals in order while tracking available cash.",
        "code": "if (cash >= x) cash -= x;",
        "topics": "Conditional subtraction"
      },
      {
        "name": "Beautiful Matrix",
        "url": "https://codeforces.com/problemset/problem/263/A",
        "source": "Codeforces",
        "brief": "Move the one to the center using adjacent swaps.",
        "code": "int moves = abs(r-2)+abs(c-2);",
        "topics": "Manhattan distance"
      },
      {
        "name": "Following Directions",
        "url": "https://codeforces.com/problemset/problem/1791/B",
        "source": "Codeforces",
        "brief": "Test whether a walk ever reaches the target point.",
        "code": "if (c=='U') ++y;",
        "topics": "Coordinates"
      },
      {
        "name": "Games",
        "url": "https://codeforces.com/problemset/problem/268/A",
        "source": "Codeforces",
        "brief": "Count home and away uniform clashes.",
        "code": "if (home[i] == away[j]) ++count;",
        "topics": "Pair enumeration"
      },
      {
        "name": "Insomnia cure",
        "url": "https://codeforces.com/problemset/problem/148/A",
        "source": "Codeforces",
        "brief": "Count dragons affected by at least one periodic rule.",
        "code": "if (i%k == 0) hit[i]=true;",
        "topics": "Divisibility"
      },
      {
        "name": "Beautiful Year",
        "url": "https://codeforces.com/problemset/problem/271/A",
        "source": "Codeforces",
        "brief": "Find the next year with distinct digits.",
        "code": "string s = to_string(year);",
        "topics": "Digit uniqueness"
      },
      {
        "name": "Queue at the School",
        "url": "https://codeforces.com/problemset/problem/266/B",
        "source": "Codeforces",
        "brief": "Simulate simultaneous swaps without moving anyone twice.",
        "code": "swap(s[i],s[i+1]); ++i;",
        "topics": "Simultaneous swaps"
      },
      {
        "name": "Arrival of the General",
        "url": "https://codeforces.com/problemset/problem/144/A",
        "source": "Codeforces",
        "brief": "Bring the tallest and shortest soldiers to opposite ends.",
        "code": "auto first = max_element(a.begin(),a.end());",
        "topics": "Extrema and ties"
      },
      {
        "name": "Increasing Array",
        "url": "https://cses.fi/problemset/task/1094/",
        "source": "CSES",
        "brief": "Count increments needed for a nondecreasing sequence.",
        "code": "moves += max(0LL, prev-x);",
        "topics": "Greedy increments"
      },
      {
        "name": "Kefa and First Steps",
        "url": "https://codeforces.com/problemset/problem/580/A",
        "source": "Codeforces",
        "brief": "Measure the longest nondecreasing segment.",
        "code": "run = x >= prev ? run+1 : 1;",
        "topics": "Longest run"
      }
    ]
  },
  {
    "title": "Sorting and neighbours",
    "topic": "Ordering",
    "items": [
      {
        "name": "Gravity Flip",
        "url": "https://codeforces.com/problemset/problem/405/A",
        "source": "Codeforces",
        "brief": "Find column heights after gravity shifts sideways.",
        "code": "sort(a.begin(),a.end());",
        "topics": "Sorting"
      },
      {
        "name": "Helpful Maths",
        "url": "https://codeforces.com/problemset/problem/339/A",
        "source": "Codeforces",
        "brief": "Reorder the terms of a sum.",
        "code": "for (char c:s) if (c!='+') digits.push_back(c);",
        "topics": "Parsing and sorting"
      },
      {
        "name": "Distinct Numbers",
        "url": "https://cses.fi/problemset/task/1621/",
        "source": "CSES",
        "brief": "Count unique values in a list.",
        "code": "auto last = unique(a.begin(),a.end());",
        "topics": "Deduplication"
      },
      {
        "name": "Increasing",
        "url": "https://codeforces.com/problemset/problem/1742/B",
        "source": "Codeforces",
        "brief": "Decide whether rearrangement can give strict increase.",
        "code": "set<int> values(a.begin(),a.end());",
        "topics": "Uniqueness"
      },
      {
        "name": "Racing Horses",
        "url": "https://www.codechef.com/problems/HORSES",
        "source": "CodeChef",
        "brief": "Minimize the difference between two horse skills.",
        "code": "best = min(best,a[i]-a[i-1]);",
        "topics": "Adjacent differences"
      },
      {
        "name": "Puzzles",
        "url": "https://codeforces.com/problemset/problem/337/A",
        "source": "Codeforces",
        "brief": "Choose puzzles with the smallest size spread.",
        "code": "best = min(best,a[i+k-1]-a[i]);",
        "topics": "Sorted windows"
      },
      {
        "name": "Twins",
        "url": "https://codeforces.com/problemset/problem/160/A",
        "source": "Codeforces",
        "brief": "Take the fewest coins to exceed the remaining sum.",
        "code": "sort(a.rbegin(),a.rend());",
        "topics": "Descending prefix"
      },
      {
        "name": "Dragons",
        "url": "https://codeforces.com/problemset/problem/230/A",
        "source": "Codeforces",
        "brief": "Find an order of battles that allows every victory.",
        "code": "sort(dragons.begin(),dragons.end());",
        "topics": "Greedy ordering"
      },
      {
        "name": "Even Array",
        "url": "https://codeforces.com/problemset/problem/1367/B",
        "source": "Codeforces",
        "brief": "Count swaps to match index and value parity.",
        "code": "if (i%2 != a[i]%2) ++bad[i%2];",
        "topics": "Parity mismatch"
      },
      {
        "name": "Chef and Rainbow Array",
        "url": "https://www.codechef.com/problems/RAINBOWA",
        "source": "CodeChef",
        "brief": "Validate the increasing and mirrored color runs.",
        "code": "if (a[i] != a[n-1-i]) ok=false;",
        "topics": "Symmetry"
      }
    ]
  },
  {
    "title": "Bronze simulations",
    "topic": "USACO Bronze",
    "items": [
      {
        "name": "Do You Know Your ABCs?",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=1059",
        "source": "USACO Bronze",
        "brief": "Recover three numbers from seven subset sums.",
        "code": "sort(s.begin(),s.end());",
        "topics": "Subset sums"
      },
      {
        "name": "Square Pasture",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=663",
        "source": "USACO Bronze",
        "brief": "Enclose two pastures in the smallest axis-aligned square.",
        "code": "int width = max(x2,x4)-min(x1,x3);",
        "topics": "Bounding box"
      },
      {
        "name": "Teleportation",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=807",
        "source": "USACO Bronze",
        "brief": "Compare direct travel with both orientations of a teleporter.",
        "code": "int cost = abs(a-x)+abs(b-y);",
        "topics": "Absolute distance"
      },
      {
        "name": "The Cow-Signal",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=665",
        "source": "USACO Bronze",
        "brief": "Enlarge a text image in both dimensions.",
        "code": "string block(k,c);",
        "topics": "Grid scaling"
      },
      {
        "name": "Word Processor",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=987",
        "source": "USACO Bronze",
        "brief": "Wrap words with a limit on non-space characters.",
        "code": "if (used+word.size()>limit) used=0;",
        "topics": "Line simulation"
      },
      {
        "name": "Promotion Counting",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=591",
        "source": "USACO Bronze",
        "brief": "Infer promotions between consecutive divisions.",
        "code": "gain += after[i]-before[i];",
        "topics": "Reverse accumulation"
      },
      {
        "name": "Why Did the Cow Cross the Road",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=711",
        "source": "USACO Bronze",
        "brief": "Count observed side changes for each cow.",
        "code": "if (last[id]!=-1 && last[id]!=side) ++count;",
        "topics": "Last seen state"
      },
      {
        "name": "Mixing Milk",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=855",
        "source": "USACO Bronze",
        "brief": "Simulate cyclic pours with capacity limits.",
        "code": "int pour = min(milk[i],cap[j]-milk[j]);",
        "topics": "Capacity simulation"
      },
      {
        "name": "Shell Game",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=891",
        "source": "USACO Bronze",
        "brief": "Try every starting shell and score all guesses.",
        "code": "swap(shell[a],shell[b]);",
        "topics": "Exhaustive simulation"
      },
      {
        "name": "Uddered but not Herd",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=1083",
        "source": "USACO Bronze",
        "brief": "Count alphabet passes needed to sing a word.",
        "code": "if (rankNow<=rankPrev) ++passes;",
        "topics": "Alphabet ranks"
      }
    ]
  },
  {
    "title": "Counting and indexing",
    "topic": "USACO Bronze and ZCO",
    "items": [
      {
        "name": "The Bucket List",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=856",
        "source": "USACO Bronze",
        "brief": "Measure peak demand across bucket rental intervals.",
        "code": "delta[start]+=need; delta[end]-=need;",
        "topics": "Difference array"
      },
      {
        "name": "Block Game",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=664",
        "source": "USACO Bronze",
        "brief": "Count blocks needed for either word in each pair.",
        "code": "total[c] += max(first[c],second[c]);",
        "topics": "Maximum frequencies"
      },
      {
        "name": "The Bovine Shuffle",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=760",
        "source": "USACO Bronze",
        "brief": "Undo repeated applications of a shuffle.",
        "code": "before[i] = after[dest[i]];",
        "topics": "Permutation inversion"
      },
      {
        "name": "Bovine Genomics",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=736",
        "source": "USACO Bronze",
        "brief": "Find positions that separate two sets of genomes.",
        "code": "set<char> bases; bases.insert(s[col]);",
        "topics": "Column sets"
      },
      {
        "name": "Cow Gymnastics",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=963",
        "source": "USACO Bronze",
        "brief": "Count pairs consistently ordered across all sessions.",
        "code": "if (rank[a]<rank[b]) ++wins[a][b];",
        "topics": "Pair comparisons"
      },
      {
        "name": "Daisy Chains",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=1060",
        "source": "USACO Bronze",
        "brief": "Count intervals whose average is present.",
        "code": "long long sum = pref[r+1]-pref[l];",
        "topics": "Prefix averages"
      },
      {
        "name": "Hoof, Paper, Scissors",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=688",
        "source": "USACO Bronze",
        "brief": "Try assignments of labels to game gestures.",
        "code": "next_permutation(order.begin(),order.end());",
        "topics": "Gesture permutations"
      },
      {
        "name": "Don't Be Last!",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=687",
        "source": "USACO Bronze",
        "brief": "Find a unique second-lowest milk producer.",
        "code": "map<string,int> milk;",
        "topics": "Second minimum"
      },
      {
        "name": "Why Did the Cow Cross the Road II",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=712",
        "source": "USACO Bronze",
        "brief": "Count pairs of intersecting paths on a circle.",
        "code": "int right = s.rfind(c);",
        "topics": "Crossing pairs"
      },
      {
        "name": "Video Game",
        "url": "https://www.iarcs.org.in/inoi/2014/zco2014/zco2014-1a.php",
        "source": "ZCO",
        "brief": "Move a crane and boxes while enforcing stack limits.",
        "code": "if (height[pos]<limit && holding) ++height[pos];",
        "topics": "Crane simulation"
      }
    ]
  },
  {
    "title": "Complete search",
    "topic": "Enumeration and stacks",
    "items": [
      {
        "name": "Milk Pails",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=615",
        "source": "USACO Bronze",
        "brief": "Maximize filled volume using two pail sizes.",
        "code": "int volume = i*x+j*y;",
        "topics": "Nested loops"
      },
      {
        "name": "Diamond Collector",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=639",
        "source": "USACO Bronze",
        "brief": "Find the largest group within a size tolerance.",
        "code": "while (a[r]-a[l]>k) ++l;",
        "topics": "Sorted windows"
      },
      {
        "name": "Triangles",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=1011",
        "source": "USACO Bronze",
        "brief": "Maximize twice the area of an axis-aligned right triangle.",
        "code": "int twiceArea = abs(x1-x2)*abs(y1-y3);",
        "topics": "Coordinate triples"
      },
      {
        "name": "Lifeguards",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=784",
        "source": "USACO Bronze",
        "brief": "Remove one guard while preserving maximum coverage.",
        "code": "if (i==removed) continue;",
        "topics": "Interval coverage"
      },
      {
        "name": "Non-Transitive Dice",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=1180",
        "source": "USACO Bronze",
        "brief": "Find a die that completes a non-transitive cycle.",
        "code": "wins += (a[i]>b[j]);",
        "topics": "Dice enumeration"
      },
      {
        "name": "Photoshoot",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=988",
        "source": "USACO Bronze",
        "brief": "Recover a permutation from adjacent sums.",
        "code": "a[i+1]=sum[i]-a[i];",
        "topics": "Permutation reconstruction"
      },
      {
        "name": "Angry Cows",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=592",
        "source": "USACO Bronze",
        "brief": "Try explosion starting points and count reached bales.",
        "code": "int reach = x[i]+radius;",
        "topics": "Chain reactions"
      },
      {
        "name": "Creating Strings",
        "url": "https://cses.fi/problemset/task/1622/",
        "source": "CSES",
        "brief": "Enumerate distinct permutations in order.",
        "code": "next_permutation(s.begin(),s.end());",
        "topics": "Permutations"
      },
      {
        "name": "Apple Division",
        "url": "https://cses.fi/problemset/task/1623/",
        "source": "CSES",
        "brief": "Partition apples to minimize the weight difference.",
        "code": "if (mask & (1<<i)) sum += a[i];",
        "topics": "Subset enumeration"
      },
      {
        "name": "Matched Brackets",
        "url": "https://www.iarcs.org.in/inoi/2012/zco2012/zco2012-1a.php",
        "source": "ZCO",
        "brief": "Track nesting depth and the longest matched block.",
        "code": "depth += x==1 ? 1 : -1;",
        "topics": "Bracket depth"
      }
    ]
  },
  {
    "title": "Constructive patterns",
    "topic": "Modular arithmetic and parity",
    "items": [
      {
        "name": "Bit Strings",
        "url": "https://cses.fi/problemset/task/1617/",
        "source": "CSES",
        "brief": "Count binary strings of a fixed length.",
        "code": "ans = ans*2%mod;",
        "topics": "Modular powers"
      },
      {
        "name": "Exponentiation",
        "url": "https://cses.fi/problemset/task/1095/",
        "source": "CSES",
        "brief": "Compute large powers modulo a prime.",
        "code": "if (b&1) ans=ans*a%mod;",
        "topics": "Binary exponentiation"
      },
      {
        "name": "Counting Divisors",
        "url": "https://cses.fi/problemset/task/1713/",
        "source": "CSES",
        "brief": "Find the divisor count for each integer.",
        "code": "for(int j=d;j<=n;j+=d) ++count[j];",
        "topics": "Divisor sieve"
      },
      {
        "name": "Trailing Zeros",
        "url": "https://cses.fi/problemset/task/1618/",
        "source": "CSES",
        "brief": "Count factors of ten in a factorial.",
        "code": "n/=5; zeros+=n;",
        "topics": "Prime factors"
      },
      {
        "name": "Permutations",
        "url": "https://cses.fi/problemset/task/1070/",
        "source": "CSES",
        "brief": "Reorder numbers so neighbors never differ by one.",
        "code": "for (int i=2;i<=n;i+=2) cout<<i<<' ';",
        "topics": "Parity construction"
      },
      {
        "name": "Coin Piles",
        "url": "https://cses.fi/problemset/task/1754/",
        "source": "CSES",
        "brief": "Decide whether paired moves can empty both piles.",
        "code": "bool divisible = (a+b)%3==0;",
        "topics": "Linear equations"
      },
      {
        "name": "Number Spiral",
        "url": "https://cses.fi/problemset/task/1071/",
        "source": "CSES",
        "brief": "Compute the value at a spiral coordinate.",
        "code": "long long layer = max(x,y);",
        "topics": "Layer parity"
      },
      {
        "name": "Two Knights",
        "url": "https://cses.fi/problemset/task/1072/",
        "source": "CSES",
        "brief": "Count nonattacking knight pairs for each board size.",
        "code": "long long pairs = cells*(cells-1)/2;",
        "topics": "Complement counting"
      },
      {
        "name": "Two Sets",
        "url": "https://cses.fi/problemset/task/1092/",
        "source": "CSES",
        "brief": "Partition consecutive integers into equal sums.",
        "code": "if (target>=i) target-=i;",
        "topics": "Greedy partition"
      },
      {
        "name": "Palindrome Reorder",
        "url": "https://cses.fi/problemset/task/1755/",
        "source": "CSES",
        "brief": "Rearrange letters into a palindrome if possible.",
        "code": "half.append(freq[c]/2,c);",
        "topics": "Character counts"
      }
    ]
  },
  {
    "title": "Greedy choices and pairs",
    "topic": "Sorting and two pointers",
    "items": [
      {
        "name": "Cow College",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=1251",
        "source": "USACO Bronze",
        "brief": "Pick a tuition price to maximize revenue.",
        "code": "long long revenue = 1LL*a[i]*(n-i);",
        "topics": "Revenue optimization"
      },
      {
        "name": "Smart Phone",
        "url": "https://www.iarcs.org.in/inoi/2014/zco2014/zco2014-2a.php",
        "source": "ZCO",
        "brief": "Choose a single price using customer budgets.",
        "code": "long long buyers = n-i;",
        "topics": "Sorted budgets"
      },
      {
        "name": "Stick Lengths",
        "url": "https://cses.fi/problemset/task/1074/",
        "source": "CSES",
        "brief": "Minimize total distance to one common stick length.",
        "code": "auto median = a[n/2];",
        "topics": "Median"
      },
      {
        "name": "BerSU Ball",
        "url": "https://codeforces.com/problemset/problem/489/B",
        "source": "Codeforces",
        "brief": "Pair dancers whose skills differ by at most one.",
        "code": "if (abs(a[i]-b[j])<=1) ++pairs;",
        "topics": "Two pointers"
      },
      {
        "name": "Apartments",
        "url": "https://cses.fi/problemset/task/1084/",
        "source": "CSES",
        "brief": "Match applicants to acceptable apartments.",
        "code": "if (size < need-k) ++j;",
        "topics": "Two pointers"
      },
      {
        "name": "Ferris Wheel",
        "url": "https://cses.fi/problemset/task/1090/",
        "source": "CSES",
        "brief": "Minimize gondolas with at most two passengers each.",
        "code": "if (a[l]+a[r]<=limit) ++l;",
        "topics": "Greedy pairing"
      },
      {
        "name": "Sum of Two Values",
        "url": "https://cses.fi/problemset/task/1640/",
        "source": "CSES",
        "brief": "Find two distinct indices with a target sum.",
        "code": "auto it = pos.find(target-x);",
        "topics": "Complement search"
      },
      {
        "name": "Chewing",
        "url": "https://www.iarcs.org.in/inoi/2013/zco2013/zco2013-2a.php",
        "source": "ZCO",
        "brief": "Count pairs below a total hardness limit.",
        "code": "if (a[l]+a[r]<k) count+=r-l;",
        "topics": "Pair counting"
      },
      {
        "name": "Movie Festival",
        "url": "https://cses.fi/problemset/task/1629/",
        "source": "CSES",
        "brief": "Watch as many nonoverlapping movies as possible.",
        "code": "if (start>=finish) finish=end;",
        "topics": "Interval scheduling"
      },
      {
        "name": "Paired Up",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=738",
        "source": "USACO Silver",
        "brief": "Minimize the largest milk sum among cow pairs.",
        "code": "long long pairs = min(leftCount,rightCount);",
        "topics": "Pairing extremes"
      }
    ]
  },
  {
    "title": "Prefix sums and Silver",
    "topic": "Prefix differences",
    "items": [
      {
        "name": "Static Range Sum Queries",
        "url": "https://cses.fi/problemset/task/1646/",
        "source": "CSES",
        "brief": "Answer inclusive interval sum queries.",
        "code": "long long sum = pref[r]-pref[l-1];",
        "topics": "Prefix differences"
      },
      {
        "name": "Fence",
        "url": "https://codeforces.com/problemset/problem/363/B",
        "source": "Codeforces",
        "brief": "Locate the cheapest run of consecutive planks.",
        "code": "sum += a[i]-a[i-k];",
        "topics": "Fixed window"
      },
      {
        "name": "Kuriyama Mirai's Stones",
        "url": "https://codeforces.com/problemset/problem/433/B",
        "source": "Codeforces",
        "brief": "Answer sums in original or sorted order.",
        "code": "auto sorted = a; sort(sorted.begin(),sorted.end());",
        "topics": "Two prefix arrays"
      },
      {
        "name": "Breed Counting",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=572",
        "source": "USACO Silver",
        "brief": "Count each cow breed on a given interval.",
        "code": "++pref[i][breed];",
        "topics": "Frequency prefixes"
      },
      {
        "name": "Books",
        "url": "https://codeforces.com/problemset/problem/279/B",
        "source": "Codeforces",
        "brief": "Read the most consecutive books within a time budget.",
        "code": "while (sum>limit) sum-=a[l++];",
        "topics": "Sliding window"
      },
      {
        "name": "Subarray Sums I",
        "url": "https://cses.fi/problemset/task/1660/",
        "source": "CSES",
        "brief": "Count positive-array intervals with a target sum.",
        "code": "while (sum>target) sum-=a[l++];",
        "topics": "Two pointers"
      },
      {
        "name": "Maximum Subarray Sum",
        "url": "https://cses.fi/problemset/task/1643/",
        "source": "CSES",
        "brief": "Find a nonempty subarray of maximum sum.",
        "code": "bestEnd = max(x,bestEnd+x);",
        "topics": "Kadane’s algorithm"
      },
      {
        "name": "My Cow Ate My Homework",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=762",
        "source": "USACO Silver",
        "brief": "Drop a prefix and the lowest remaining score to maximize the average.",
        "code": "smallest = min(smallest,a[i]);",
        "topics": "Suffix sum and minimum"
      },
      {
        "name": "Subsequences Summing to Sevens",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=595",
        "source": "USACO Silver",
        "brief": "Find the longest interval whose sum is divisible by seven.",
        "code": "auto rem = sum%7;",
        "topics": "Remainder classes"
      },
      {
        "name": "Subarray Divisibility",
        "url": "https://cses.fi/problemset/task/1662/",
        "source": "CSES",
        "brief": "Count subarrays whose sum is divisible by the array length.",
        "code": "auto rem = (sum%n+n)%n;",
        "topics": "Prefix remainders"
      }
    ]
  },
  {
    "title": "Binary search",
    "topic": "Bounds and feasibility",
    "items": [
      {
        "name": "Acowdemia I",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=1131",
        "source": "USACO Bronze",
        "brief": "Maximize an h-index using limited citations.",
        "code": "sort(a.rbegin(),a.rend());",
        "topics": "Feasibility search"
      },
      {
        "name": "Worms",
        "url": "https://codeforces.com/problemset/problem/474/B",
        "source": "Codeforces",
        "brief": "Identify the pile containing a numbered worm.",
        "code": "auto it = lower_bound(pref.begin(),pref.end(),worm);",
        "topics": "Prefix lower bound"
      },
      {
        "name": "Interesting drink",
        "url": "https://codeforces.com/problemset/problem/706/B",
        "source": "Codeforces",
        "brief": "Count affordable shops for each daily budget.",
        "code": "auto it = upper_bound(a.begin(),a.end(),budget);",
        "topics": "Upper bound"
      },
      {
        "name": "Wormholes",
        "url": "https://www.iarcs.org.in/inoi/2012/zco2012/zco2012-1b.php",
        "source": "ZCO",
        "brief": "Find the shortest trip covering an entire contest.",
        "code": "auto it = upper_bound(v.begin(),v.end(),start);",
        "topics": "Sorted endpoints"
      },
      {
        "name": "K-th Not Divisible by n",
        "url": "https://codeforces.com/problemset/problem/1352/C",
        "source": "Codeforces",
        "brief": "Find the kth positive integer not divisible by n.",
        "code": "int count = x-x/n;",
        "topics": "Integer division"
      },
      {
        "name": "MooBuzz",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=966",
        "source": "USACO Silver",
        "brief": "Find the nth number that survives two divisibility exclusions.",
        "code": "long long count = x-x/3-x/5+x/15;",
        "topics": "Periodic counting"
      },
      {
        "name": "Sleeping in Class",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=1203",
        "source": "USACO Bronze",
        "brief": "Merge adjacent periods into equal totals with minimum merges.",
        "code": "if (total%groups) continue;",
        "topics": "Equal-sum partitions"
      },
      {
        "name": "Factory Machines",
        "url": "https://cses.fi/problemset/task/1620/",
        "source": "CSES",
        "brief": "Find the earliest time machines meet a target.",
        "code": "made += time/speed;",
        "topics": "Binary search on time"
      },
      {
        "name": "Convention",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=858",
        "source": "USACO Silver",
        "brief": "Minimize the longest wait for a bus.",
        "code": "if (arrival-first>wait) ++buses;",
        "topics": "Greedy feasibility"
      },
      {
        "name": "Array Division",
        "url": "https://cses.fi/problemset/task/1085/",
        "source": "CSES",
        "brief": "Minimize the largest sum after splitting an array.",
        "code": "if (sum+x>limit) ++parts;",
        "topics": "Partition feasibility"
      }
    ]
  },
  {
    "title": "Counting and reachability",
    "topic": "Dynamic programming",
    "items": [
      {
        "name": "Cow Dance Show",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=690",
        "source": "USACO Silver",
        "brief": "Find the minimum stage size that meets a deadline.",
        "code": "priority_queue<int,vector<int>,greater<int>> stage;",
        "topics": "Priority queue and binary search"
      },
      {
        "name": "Berry Picking",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=990",
        "source": "USACO Silver",
        "brief": "Maximize berries under alternating basket selection.",
        "code": "int full = berries/size;",
        "topics": "Basket enumeration"
      },
      {
        "name": "Dice Combinations",
        "url": "https://cses.fi/problemset/task/1633/",
        "source": "CSES",
        "brief": "Count ordered dice rolls reaching a sum.",
        "code": "dp[s] = (dp[s]+dp[s-roll])%mod;",
        "topics": "Ordered compositions"
      },
      {
        "name": "Minimizing Coins",
        "url": "https://cses.fi/problemset/task/1634/",
        "source": "CSES",
        "brief": "Minimize coins for an exact sum.",
        "code": "dp[s]=min(dp[s],dp[s-c]+1);",
        "topics": "Minimum-cost DP"
      },
      {
        "name": "Coin Combinations I",
        "url": "https://cses.fi/problemset/task/1635/",
        "source": "CSES",
        "brief": "Count ordered sequences of coins.",
        "code": "for (int c:coins) if (s>=c) dp[s]=(dp[s]+dp[s-c])%mod;",
        "topics": "Ordered coin DP"
      },
      {
        "name": "Coin Combinations II",
        "url": "https://cses.fi/problemset/task/1636/",
        "source": "CSES",
        "brief": "Count coin combinations independent of order.",
        "code": "for (int s=c;s<=n;++s) dp[s]=(dp[s]+dp[s-c])%mod;",
        "topics": "Unordered coin DP"
      },
      {
        "name": "Removing Digits",
        "url": "https://cses.fi/problemset/task/1637/",
        "source": "CSES",
        "brief": "Minimize moves that subtract a present digit.",
        "code": "int digit = x%10;",
        "topics": "Digit DP transitions"
      },
      {
        "name": "Cut Ribbon",
        "url": "https://codeforces.com/problemset/problem/189/A",
        "source": "Codeforces",
        "brief": "Maximize the number of exact ribbon pieces.",
        "code": "dp[i]=max(dp[i],1+dp[i-len]);",
        "topics": "Unbounded knapsack"
      },
      {
        "name": "Grid Paths I",
        "url": "https://cses.fi/problemset/task/1638/",
        "source": "CSES",
        "brief": "Count paths avoiding blocked cells.",
        "code": "dp[j]=(dp[j]+dp[j-1])%mod;",
        "topics": "Grid DP"
      },
      {
        "name": "Money Sums",
        "url": "https://cses.fi/problemset/task/1745/",
        "source": "CSES",
        "brief": "List sums achievable using each coin at most once.",
        "code": "possible |= possible << value;",
        "topics": "Subset sum"
      }
    ]
  },
  {
    "title": "Dynamic programming",
    "topic": "ZCO and USACO Gold",
    "items": [
      {
        "name": "Book Shop",
        "url": "https://cses.fi/problemset/task/1158/",
        "source": "CSES",
        "brief": "Maximize pages within a fixed budget.",
        "code": "dp[j]=max(dp[j],dp[j-cost]+pages);",
        "topics": "0/1 knapsack"
      },
      {
        "name": "Fruit Feast",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=574",
        "source": "USACO Gold",
        "brief": "Maximize fullness with one optional drink of water.",
        "code": "if (reachable[i]) after[i/2]=true;",
        "topics": "Two-state reachability"
      },
      {
        "name": "Increasing Subsequence",
        "url": "https://cses.fi/problemset/task/1145/",
        "source": "CSES",
        "brief": "Find the longest strictly increasing subsequence.",
        "code": "auto it = lower_bound(tails.begin(),tails.end(),x);",
        "topics": "Patience sorting"
      },
      {
        "name": "Edit Distance",
        "url": "https://cses.fi/problemset/task/1639/",
        "source": "CSES",
        "brief": "Minimize insertions, deletions and replacements.",
        "code": "int change = (a[i-1]!=b[j-1]);",
        "topics": "Edit distance DP"
      },
      {
        "name": "Boredom",
        "url": "https://codeforces.com/problemset/problem/455/A",
        "source": "Codeforces",
        "brief": "Select values for points while excluding neighbors.",
        "code": "dp[i]=max(dp[i-1],dp[i-2]+1LL*i*freq[i]);",
        "topics": "Independent set DP"
      },
      {
        "name": "Round Table",
        "url": "https://www.iarcs.org.in/inoi/2012/zco2012/zco2012-2b.php",
        "source": "ZCO",
        "brief": "Cover every neighboring pair on a circle at minimum cost.",
        "code": "take = cost+min(prevTake,prevSkip);",
        "topics": "Circular DP"
      },
      {
        "name": "SUPW",
        "url": "https://www.iarcs.org.in/inoi/2014/zco2014/zco2014-1b.php",
        "source": "ZCO",
        "brief": "Minimize work while covering every three consecutive days.",
        "code": "dp[i]=cost[i]+min({dp[i-1],dp[i-2],dp[i-3]});",
        "topics": "Sliding minimum DP"
      },
      {
        "name": "IPL",
        "url": "https://www.iarcs.org.in/inoi/2014/zco2014/zco2014-2b.php",
        "source": "ZCO",
        "brief": "Maximize earnings without playing three consecutive matches.",
        "code": "long long playTwo = dp[i-3]+a[i-1]+a[i];",
        "topics": "Take or skip DP"
      },
      {
        "name": "Array Description",
        "url": "https://cses.fi/problemset/task/1746/",
        "source": "CSES",
        "brief": "Count valid arrays with some entries fixed.",
        "code": "long long ways = prev[x-1]+prev[x]+prev[x+1];",
        "topics": "Adjacent states"
      },
      {
        "name": "Teamwork",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=863",
        "source": "USACO Gold",
        "brief": "Partition cows into teams scored by the best member.",
        "code": "best=max(best,dp[i-k]+k*largest);",
        "topics": "Partition DP"
      }
    ]
  },
  {
    "title": "String transformations",
    "topic": "Case and parsing",
    "items": [
      {
        "name": "Word Capitalization",
        "url": "https://codeforces.com/problemset/problem/281/A",
        "source": "Codeforces",
        "brief": "Capitalize only the first letter.",
        "code": "s[0]=toupper((unsigned char)s[0]);",
        "topics": "implementation, strings"
      },
      {
        "name": "String Task",
        "url": "https://codeforces.com/problemset/problem/118/A",
        "source": "Codeforces",
        "brief": "Filter vowels and prefix lowercase consonants with dots.",
        "code": "if (vowels.find(c)==string::npos) cout<<'.'<<c;",
        "topics": "implementation, strings"
      },
      {
        "name": "Football",
        "url": "https://codeforces.com/problemset/problem/96/A",
        "source": "Codeforces",
        "brief": "Detect seven consecutive players from one side.",
        "code": "run = c==prev ? run+1 : 1;",
        "topics": "implementation, strings"
      },
      {
        "name": "Dubstep",
        "url": "https://codeforces.com/problemset/problem/208/A",
        "source": "Codeforces",
        "brief": "Recover words separated by repeated sound effects.",
        "code": "auto pos=s.find(\"WUB\",i);",
        "topics": "strings"
      },
      {
        "name": "cAPS lOCK",
        "url": "https://codeforces.com/problemset/problem/131/A",
        "source": "Codeforces",
        "brief": "Correct an accidental caps lock pattern.",
        "code": "bool upper = isupper((unsigned char)c);",
        "topics": "implementation, strings"
      },
      {
        "name": "Don't Try to Count",
        "url": "https://codeforces.com/problemset/problem/1881/A",
        "source": "Codeforces",
        "brief": "Count doublings until a target appears.",
        "code": "s+=s;",
        "topics": "brute force, strings"
      },
      {
        "name": "Move Brackets",
        "url": "https://codeforces.com/problemset/problem/1374/C",
        "source": "Codeforces",
        "brief": "Move brackets to restore balance.",
        "code": "balance += c=='(' ? 1 : -1;",
        "topics": "greedy, strings"
      },
      {
        "name": "Short Substrings",
        "url": "https://codeforces.com/problemset/problem/1367/A",
        "source": "Codeforces",
        "brief": "Reverse the overlapping encoding of a word.",
        "code": "for (size_t i=0;i<s.size();i+=2) cout<<s[i];",
        "topics": "implementation, strings"
      },
      {
        "name": "Chemistry",
        "url": "https://codeforces.com/problemset/problem/1883/B",
        "source": "Codeforces",
        "brief": "Check palindrome feasibility after deletions.",
        "code": "odd += freq[c]%2;",
        "topics": "strings"
      },
      {
        "name": "Square String?",
        "url": "https://codeforces.com/problemset/problem/1619/A",
        "source": "Codeforces",
        "brief": "Check whether both halves are identical.",
        "code": "s.substr(0,n/2)==s.substr(n/2)",
        "topics": "implementation, strings"
      }
    ]
  },
  {
    "title": "Maps and multisets",
    "topic": "Associative containers",
    "items": [
      {
        "name": "Registration System",
        "url": "https://codeforces.com/problemset/problem/4/C",
        "source": "Codeforces",
        "brief": "Assign unique usernames with numeric suffixes.",
        "code": "int prior = seen[name]++;",
        "topics": "data structures, hashing, implementation"
      },
      {
        "name": "ICPC Balloons",
        "url": "https://codeforces.com/problemset/problem/1703/B",
        "source": "Codeforces",
        "brief": "Count balloons with first-solve bonuses.",
        "code": "score += seen.insert(c).second ? 2 : 1;",
        "topics": "data structures, implementation"
      },
      {
        "name": "Triple",
        "url": "https://codeforces.com/problemset/problem/1669/B",
        "source": "Codeforces",
        "brief": "Find a value that appears three times.",
        "code": "if (++freq[x]==3) ans=x;",
        "topics": "implementation, sortings"
      },
      {
        "name": "Word Game",
        "url": "https://codeforces.com/problemset/problem/1722/C",
        "source": "Codeforces",
        "brief": "Score words according to how many players used them.",
        "code": "++freq[word];",
        "topics": "data structures, implementation"
      },
      {
        "name": "A and B and Compilation Errors",
        "url": "https://codeforces.com/problemset/problem/519/B",
        "source": "Codeforces",
        "brief": "Recover errors removed between compilations.",
        "code": "long long sum = accumulate(a.begin(),a.end(),0LL);",
        "topics": "data structures, implementation, sortings"
      },
      {
        "name": "Advantage",
        "url": "https://codeforces.com/problemset/problem/1760/C",
        "source": "Codeforces",
        "brief": "Compare each athlete against their strongest rival.",
        "code": "nth_element(a.begin(),a.end()-2,a.end());",
        "topics": "data structures, implementation, sortings"
      },
      {
        "name": "Same Differences",
        "url": "https://codeforces.com/problemset/problem/1520/D",
        "source": "Codeforces",
        "brief": "Count pairs with equal value minus index.",
        "code": "pairs += freq[a[i]-i]++;",
        "topics": "data structures, hashing, math"
      },
      {
        "name": "Sereja and Suffixes",
        "url": "https://codeforces.com/problemset/problem/368/B",
        "source": "Codeforces",
        "brief": "Count different numbers in each suffix.",
        "code": "suffix[i]=seen.size();",
        "topics": "data structures, dp"
      },
      {
        "name": "Good Subarrays",
        "url": "https://codeforces.com/problemset/problem/1398/C",
        "source": "Codeforces",
        "brief": "Count digit intervals with sum equal to length.",
        "code": "count+=freq[sum-i]++;",
        "topics": "data structures, dp, math"
      },
      {
        "name": "Romantic Glasses",
        "url": "https://codeforces.com/problemset/problem/1915/E",
        "source": "Codeforces",
        "brief": "Detect an interval with equal alternating sums.",
        "code": "sum += i%2 ? -x : x;",
        "topics": "data structures, greedy, math"
      }
    ]
  },
  {
    "title": "Integer arithmetic",
    "topic": "Division and rounding",
    "items": [
      {
        "name": "Calculating Function",
        "url": "https://codeforces.com/problemset/problem/486/A",
        "source": "Codeforces",
        "brief": "Sum alternating signed integers.",
        "code": "long long pairs = n/2;",
        "topics": "implementation, math"
      },
      {
        "name": "Even Odds",
        "url": "https://codeforces.com/problemset/problem/318/A",
        "source": "Codeforces",
        "brief": "Locate a number after listing odds before evens.",
        "code": "long long odds=(n+1)/2;",
        "topics": "math"
      },
      {
        "name": "Divisibility Problem",
        "url": "https://codeforces.com/problemset/problem/1328/A",
        "source": "Codeforces",
        "brief": "Count increments to reach a multiple.",
        "code": "int extra=(b-a%b)%b;",
        "topics": "math"
      },
      {
        "name": "Expression",
        "url": "https://codeforces.com/problemset/problem/479/A",
        "source": "Codeforces",
        "brief": "Maximize an expression with two operators.",
        "code": "int option=(a+b)*c;",
        "topics": "brute force, math"
      },
      {
        "name": "Sum of Round Numbers",
        "url": "https://codeforces.com/problemset/problem/1352/A",
        "source": "Codeforces",
        "brief": "Decompose an integer into round numbers.",
        "code": "int term=(n%10)*place;",
        "topics": "implementation, math"
      },
      {
        "name": "Candies and Two Sisters",
        "url": "https://codeforces.com/problemset/problem/1335/A",
        "source": "Codeforces",
        "brief": "Count unequal positive splits.",
        "code": "int smaller=(n-1)/2;",
        "topics": "math"
      },
      {
        "name": "Soft Drinking",
        "url": "https://codeforces.com/problemset/problem/151/A",
        "source": "Codeforces",
        "brief": "Calculate the number of complete shared toasts.",
        "code": "int toasts=min({drink,fruit,salt})/n;",
        "topics": "implementation, math"
      },
      {
        "name": "Buy a Shovel",
        "url": "https://codeforces.com/problemset/problem/732/A",
        "source": "Codeforces",
        "brief": "Find a purchase price payable with available coins.",
        "code": "int last=price*i%10;",
        "topics": "brute force, constructive algorithms, implementation, math"
      },
      {
        "name": "Restoring Three Numbers",
        "url": "https://codeforces.com/problemset/problem/1154/A",
        "source": "Codeforces",
        "brief": "Recover three integers from sums.",
        "code": "sort(a.begin(),a.end());",
        "topics": "math"
      },
      {
        "name": "K-divisible Sum",
        "url": "https://codeforces.com/problemset/problem/1476/A",
        "source": "Codeforces",
        "brief": "Minimize the largest entry with a divisible total.",
        "code": "long long ceilDiv = (x+y-1)/y;",
        "topics": "binary search, constructive algorithms, greedy, math"
      }
    ]
  },
  {
    "title": "Greedy invariants",
    "topic": "Exchange arguments",
    "items": [
      {
        "name": "Hit the Lottery",
        "url": "https://codeforces.com/problemset/problem/996/A",
        "source": "Codeforces",
        "brief": "Minimize banknotes for a withdrawal.",
        "code": "count+=amount/note; amount%=note;",
        "topics": "dp, greedy"
      },
      {
        "name": "Taxi",
        "url": "https://codeforces.com/problemset/problem/158/B",
        "source": "Codeforces",
        "brief": "Pack groups of children into taxis.",
        "code": "int pairs=min(ones,threes);",
        "topics": "greedy, implementation"
      },
      {
        "name": "Halloumi Boxes",
        "url": "https://codeforces.com/problemset/problem/1903/A",
        "source": "Codeforces",
        "brief": "Test sortability under bounded reversals.",
        "code": "is_sorted(a.begin(),a.end())",
        "topics": "brute force, greedy, sortings"
      },
      {
        "name": "Line Trip",
        "url": "https://codeforces.com/problemset/problem/1901/A",
        "source": "Codeforces",
        "brief": "Find the fuel capacity needed for a return trip.",
        "code": "gap=max(gap,a[i]-a[i-1]);",
        "topics": "greedy, math"
      },
      {
        "name": "Remove Smallest",
        "url": "https://codeforces.com/problemset/problem/1399/A",
        "source": "Codeforces",
        "brief": "Test whether close-value removals can leave one number.",
        "code": "sort(a.begin(),a.end());",
        "topics": "greedy, sortings"
      },
      {
        "name": "Chewbaсca and Number",
        "url": "https://codeforces.com/problemset/problem/514/A",
        "source": "Codeforces",
        "brief": "Minimize a numeral by complementing digits.",
        "code": "char other='9'-(c-'0');",
        "topics": "greedy, implementation"
      },
      {
        "name": "Choosing Teams",
        "url": "https://codeforces.com/problemset/problem/432/A",
        "source": "Codeforces",
        "brief": "Build eligible teams of three.",
        "code": "if (5-x>=k) ++eligible;",
        "topics": "greedy, implementation, sortings"
      },
      {
        "name": "Sale",
        "url": "https://codeforces.com/problemset/problem/34/B",
        "source": "Codeforces",
        "brief": "Maximize profit by taking discounted televisions.",
        "code": "if (price<0) profit-=price;",
        "topics": "greedy, sortings"
      },
      {
        "name": "Balanced Round",
        "url": "https://codeforces.com/problemset/problem/1850/D",
        "source": "Codeforces",
        "brief": "Remove problems to limit adjacent difficulty gaps.",
        "code": "if (a[i]-a[i-1]>k) start=i;",
        "topics": "brute force, greedy, implementation, sortings"
      },
      {
        "name": "Two Arrays And Swaps",
        "url": "https://codeforces.com/problemset/problem/1353/B",
        "source": "Codeforces",
        "brief": "Maximize one array sum with limited swaps.",
        "code": "swap(a[i],b[i]);",
        "topics": "greedy, sortings"
      }
    ]
  },
  {
    "title": "Two-pointer scans",
    "topic": "Endpoints and runs",
    "items": [
      {
        "name": "Sereja and Dima",
        "url": "https://codeforces.com/problemset/problem/381/A",
        "source": "Codeforces",
        "brief": "Simulate greedy choices from the two ends.",
        "code": "int pick=a[l]>a[r]?a[l++]:a[r--];",
        "topics": "greedy, implementation, two pointers"
      },
      {
        "name": "Prepend and Append",
        "url": "https://codeforces.com/problemset/problem/1791/C",
        "source": "Codeforces",
        "brief": "Undo pairs of opposite endpoint bits.",
        "code": "while (l<r && s[l]!=s[r]) {++l; --r;}",
        "topics": "implementation, two pointers"
      },
      {
        "name": "Favorite Sequence",
        "url": "https://codeforces.com/problemset/problem/1462/A",
        "source": "Codeforces",
        "brief": "Restore a sequence by alternating ends.",
        "code": "if (l<=r) cout<<a[r--];",
        "topics": "implementation, two pointers"
      },
      {
        "name": "Eating Candies",
        "url": "https://codeforces.com/problemset/problem/1669/F",
        "source": "Codeforces",
        "brief": "Maximize candies eaten with equal totals from both ends.",
        "code": "if (leftSum<rightSum) leftSum+=a[l++];",
        "topics": "binary search, data structures, greedy, two pointers"
      },
      {
        "name": "Ski Resort",
        "url": "https://codeforces.com/problemset/problem/1840/C",
        "source": "Codeforces",
        "brief": "Count sufficiently long cold periods.",
        "code": "run=x<=limit ? run+1 : 0;",
        "topics": "combinatorics, math, two pointers"
      },
      {
        "name": "Black and White Stripe",
        "url": "https://codeforces.com/problemset/problem/1690/D",
        "source": "Codeforces",
        "brief": "Minimize recoloring inside a fixed window.",
        "code": "white-=s[i-k]=='W';",
        "topics": "implementation, two pointers"
      },
      {
        "name": "Traffic Light",
        "url": "https://codeforces.com/problemset/problem/1744/C",
        "source": "Codeforces",
        "brief": "Find the worst wait for a green light.",
        "code": "string twice=s+s;",
        "topics": "binary search, implementation, two pointers"
      },
      {
        "name": "Alternating Subsequence",
        "url": "https://codeforces.com/problemset/problem/1343/C",
        "source": "Codeforces",
        "brief": "Maximize sum among longest alternating sign subsequences.",
        "code": "best=max(best,x);",
        "topics": "dp, greedy, two pointers"
      },
      {
        "name": "1D Eraser",
        "url": "https://codeforces.com/problemset/problem/1873/D",
        "source": "Codeforces",
        "brief": "Cover black cells with fixed-width strokes.",
        "code": "if (s[i]=='B') i+=k;",
        "topics": "greedy, implementation, two pointers"
      },
      {
        "name": "Number of Ways",
        "url": "https://codeforces.com/problemset/problem/466/C",
        "source": "Codeforces",
        "brief": "Count cuts into three equal-sum parts.",
        "code": "if (sum==2*target) ans+=ways;",
        "topics": "binary search, brute force, data structures, dp, two pointers"
      }
    ]
  },
  {
    "title": "Search on answers",
    "topic": "Monotone predicates",
    "items": [
      {
        "name": "New Year and Hurry",
        "url": "https://codeforces.com/problemset/problem/750/A",
        "source": "Codeforces",
        "brief": "Fit the most problems before the party.",
        "code": "int time=5*mid*(mid+1)/2;",
        "topics": "binary search, brute force, implementation, math"
      },
      {
        "name": "Vanya and Lanterns",
        "url": "https://codeforces.com/problemset/problem/492/B",
        "source": "Codeforces",
        "brief": "Minimize the radius covering a street.",
        "code": "double radius=(x[i]-x[i-1])/2.0;",
        "topics": "binary search, implementation, math, sortings"
      },
      {
        "name": "Can I Square?",
        "url": "https://codeforces.com/problemset/problem/1915/C",
        "source": "Codeforces",
        "brief": "Check whether the total forms a square.",
        "code": "long long root=sqrtl(sum);",
        "topics": "binary search, implementation"
      },
      {
        "name": "Building an Aquarium",
        "url": "https://codeforces.com/problemset/problem/1873/E",
        "source": "Codeforces",
        "brief": "Maximize water height within a volume budget.",
        "code": "need+=max(0LL,level-h);",
        "topics": "binary search, sortings"
      },
      {
        "name": "Scuza",
        "url": "https://codeforces.com/problemset/problem/1742/E",
        "source": "Codeforces",
        "brief": "Answer reachable-height queries for bounded steps.",
        "code": "auto it=upper_bound(maxima.begin(),maxima.end(),k);",
        "topics": "binary search, greedy, math"
      },
      {
        "name": "Queries about less or equal elements",
        "url": "https://codeforces.com/problemset/problem/600/B",
        "source": "Codeforces",
        "brief": "Count elements at most each query.",
        "code": "upper_bound(a.begin(),a.end(),q)-a.begin()",
        "topics": "binary search, data structures, sortings, two pointers"
      },
      {
        "name": "Sum of Cubes",
        "url": "https://codeforces.com/problemset/problem/1490/C",
        "source": "Codeforces",
        "brief": "Represent a number as two positive cubes.",
        "code": "long long cube=i*i*i;",
        "topics": "binary search, brute force, math"
      },
      {
        "name": "Maximum Median",
        "url": "https://codeforces.com/problemset/problem/1201/C",
        "source": "Codeforces",
        "brief": "Maximize the median with a limited number of increments.",
        "code": "cost+=max(0LL,mid-a[i]);",
        "topics": "binary search, greedy, math, sortings"
      },
      {
        "name": "Magic Powder - 1",
        "url": "https://codeforces.com/problemset/problem/670/D1",
        "source": "Codeforces",
        "brief": "Maximize cookies with limited extra ingredients.",
        "code": "extra+=max(0LL,mid*a[i]-b[i]);",
        "topics": "binary search, brute force, implementation"
      },
      {
        "name": "Hamburgers",
        "url": "https://codeforces.com/problemset/problem/371/C",
        "source": "Codeforces",
        "brief": "Maximize hamburgers given inventory and money.",
        "code": "cost+=max(0LL,need-have)*price;",
        "topics": "binary search, brute force"
      }
    ]
  },
  {
    "title": "Divisibility",
    "topic": "Primes and factors",
    "items": [
      {
        "name": "Lucky Division",
        "url": "https://codeforces.com/problemset/problem/122/A",
        "source": "Codeforces",
        "brief": "Test divisibility by a lucky number.",
        "code": "if (n%d==0) found=true;",
        "topics": "brute force, number theory"
      },
      {
        "name": "T-primes",
        "url": "https://codeforces.com/problemset/problem/230/B",
        "source": "Codeforces",
        "brief": "Identify integers with exactly three divisors.",
        "code": "long long root=sqrtl(x);",
        "topics": "binary search, implementation, math, number theory"
      },
      {
        "name": "Odd Divisor",
        "url": "https://codeforces.com/problemset/problem/1475/A",
        "source": "Codeforces",
        "brief": "Detect an odd divisor greater than one.",
        "code": "while (n%2==0) n/=2;",
        "topics": "math, number theory"
      },
      {
        "name": "Design Tutorial: Learn from Math",
        "url": "https://codeforces.com/problemset/problem/472/A",
        "source": "Codeforces",
        "brief": "Split an integer into two composite numbers.",
        "code": "bool even=n%2==0;",
        "topics": "math, number theory"
      },
      {
        "name": "Maximum GCD",
        "url": "https://codeforces.com/problemset/problem/1370/A",
        "source": "Codeforces",
        "brief": "Maximize the GCD of two distinct bounded integers.",
        "code": "int d=n/2;",
        "topics": "greedy, implementation, math, number theory"
      },
      {
        "name": "Bachgold Problem",
        "url": "https://codeforces.com/problemset/problem/749/A",
        "source": "Codeforces",
        "brief": "Decompose into the most primes.",
        "code": "int threes=n%2;",
        "topics": "greedy, implementation, math, number theory"
      },
      {
        "name": "LCM Problem",
        "url": "https://codeforces.com/problemset/problem/1389/A",
        "source": "Codeforces",
        "brief": "Find a pair with LCM inside an interval.",
        "code": "long long multiple=2LL*l;",
        "topics": "constructive algorithms, greedy, math, number theory"
      },
      {
        "name": "Different Divisors",
        "url": "https://codeforces.com/problemset/problem/1474/B",
        "source": "Codeforces",
        "brief": "Minimize a number with sufficiently separated divisors.",
        "code": "auto it=lower_bound(primes.begin(),primes.end(),x);",
        "topics": "binary search, constructive algorithms, greedy, math, number theory"
      },
      {
        "name": "Longest Divisors Interval",
        "url": "https://codeforces.com/problemset/problem/1855/B",
        "source": "Codeforces",
        "brief": "Find the longest consecutive interval of divisors.",
        "code": "while (n%d==0) ++d;",
        "topics": "brute force, combinatorics, greedy, math, number theory"
      },
      {
        "name": "Product of Three Numbers",
        "url": "https://codeforces.com/problemset/problem/1294/C",
        "source": "Codeforces",
        "brief": "Factor into three distinct integers greater than one.",
        "code": "if (n%d==0) n/=d;",
        "topics": "greedy, math, number theory"
      }
    ]
  },
  {
    "title": "Bit manipulation",
    "topic": "Masks and XOR",
    "items": [
      {
        "name": "Odd One Out",
        "url": "https://codeforces.com/problemset/problem/1915/A",
        "source": "Codeforces",
        "brief": "Isolate the unmatched value in a triple.",
        "code": "int uniqueValue=a^b^c;",
        "topics": "bitmasks, implementation"
      },
      {
        "name": "Raising Bacteria",
        "url": "https://codeforces.com/problemset/problem/579/A",
        "source": "Codeforces",
        "brief": "Minimize bacteria additions with daily doubling.",
        "code": "int ones=bitset<32>(n).count();",
        "topics": "bitmasks"
      },
      {
        "name": "Mocha and Math",
        "url": "https://codeforces.com/problemset/problem/1559/A",
        "source": "Codeforces",
        "brief": "Minimize the common value using bitwise AND.",
        "code": "mask &= x;",
        "topics": "bitmasks, constructive algorithms, math"
      },
      {
        "name": "We Need the Zero",
        "url": "https://codeforces.com/problemset/problem/1805/A",
        "source": "Codeforces",
        "brief": "Append a value to balance transformed XOR.",
        "code": "total ^= x;",
        "topics": "bitmasks, brute force"
      },
      {
        "name": "Fedor and New Game",
        "url": "https://codeforces.com/problemset/problem/467/B",
        "source": "Codeforces",
        "brief": "Count armies within a Hamming distance.",
        "code": "int diff=bitset<32>(a^b).count();",
        "topics": "bitmasks, brute force, constructive algorithms, implementation"
      },
      {
        "name": "And Then There Were K",
        "url": "https://codeforces.com/problemset/problem/1527/A",
        "source": "Codeforces",
        "brief": "Find the longest prefix with nonzero AND.",
        "code": "while (power<=n/2) power*=2;",
        "topics": "bitmasks"
      },
      {
        "name": "Rock and Lever",
        "url": "https://codeforces.com/problemset/problem/1420/B",
        "source": "Codeforces",
        "brief": "Count pairs whose AND exceeds XOR.",
        "code": "int high=0; while (x>1) { x>>=1; ++high; }",
        "topics": "bitmasks, math"
      },
      {
        "name": "Petr and a Combination Lock",
        "url": "https://codeforces.com/problemset/problem/1097/B",
        "source": "Codeforces",
        "brief": "Choose rotation directions to complete whole turns.",
        "code": "angle += (mask>>i&1) ? a[i] : -a[i];",
        "topics": "bitmasks, brute force, dp"
      },
      {
        "name": "Dreamoon and WiFi",
        "url": "https://codeforces.com/problemset/problem/476/B",
        "source": "Codeforces",
        "brief": "Find the probability of reaching a target coordinate.",
        "code": "double prob=double(good)/(1<<unknown);",
        "topics": "bitmasks, brute force, combinatorics, dp, math, probabilities"
      },
      {
        "name": "XORwice",
        "url": "https://codeforces.com/problemset/problem/1421/A",
        "source": "Codeforces",
        "brief": "Minimize the sum of two XOR expressions.",
        "code": "int differing=a^b;",
        "topics": "bitmasks, greedy, math"
      }
    ]
  },
  {
    "title": "Sequence DP",
    "topic": "State transitions",
    "items": [
      {
        "name": "Fair Division",
        "url": "https://codeforces.com/problemset/problem/1472/B",
        "source": "Codeforces",
        "brief": "Split candies of weights one and two equally.",
        "code": "int target=sum/2;",
        "topics": "dp, greedy, math"
      },
      {
        "name": "New Year's Number",
        "url": "https://codeforces.com/problemset/problem/1475/B",
        "source": "Codeforces",
        "brief": "Represent a number using 2020 and 2021.",
        "code": "int remainder=n%2020;",
        "topics": "brute force, dp, math"
      },
      {
        "name": "Maximum Increase",
        "url": "https://codeforces.com/problemset/problem/702/A",
        "source": "Codeforces",
        "brief": "Find the longest strictly increasing contiguous run.",
        "code": "run=x>prev ? run+1 : 1;",
        "topics": "dp, greedy, implementation"
      },
      {
        "name": "Flipping Game",
        "url": "https://codeforces.com/problemset/problem/327/A",
        "source": "Codeforces",
        "brief": "Maximize ones after flipping one interval.",
        "code": "gain += bit ? -1 : 1;",
        "topics": "brute force, dp, implementation"
      },
      {
        "name": "Long Jumps",
        "url": "https://codeforces.com/problemset/problem/1472/C",
        "source": "Codeforces",
        "brief": "Maximize score from jumps determined by array values.",
        "code": "if (i+a[i]<n) dp[i]+=dp[i+a[i]];",
        "topics": "dp, graphs"
      },
      {
        "name": "Mortal Kombat Tower",
        "url": "https://codeforces.com/problemset/problem/1418/C",
        "source": "Codeforces",
        "brief": "Minimize a friend’s cost when alternating boss fights.",
        "code": "dp[i][0]=min(one,two);",
        "topics": "dp, graphs, greedy, shortest paths"
      },
      {
        "name": "k-Tree",
        "url": "https://codeforces.com/problemset/problem/431/C",
        "source": "Codeforces",
        "brief": "Count weighted paths containing a sufficiently heavy edge.",
        "code": "int next=used || w>=d;",
        "topics": "dp, implementation, trees"
      },
      {
        "name": "Flowers",
        "url": "https://codeforces.com/problemset/problem/474/D",
        "source": "Codeforces",
        "brief": "Count flower arrangements across length intervals.",
        "code": "ans=(pref[r]-pref[l-1]+mod)%mod;",
        "topics": "dp"
      },
      {
        "name": "Pillars",
        "url": "https://codeforces.com/problemset/problem/474/E",
        "source": "Codeforces",
        "brief": "Reconstruct a longest sequence with large consecutive differences.",
        "code": "auto it=lower_bound(h.begin(),h.end(),x);",
        "topics": "binary search, data structures, dp, sortings, trees"
      },
      {
        "name": "Hard problem",
        "url": "https://codeforces.com/problemset/problem/706/C",
        "source": "Codeforces",
        "brief": "Minimize reversal cost for sorted strings.",
        "code": "reverse(s.begin(),s.end());",
        "topics": "dp, strings"
      }
    ]
  },
  {
    "title": "Graph traversal",
    "topic": "DFS and BFS",
    "items": [
      {
        "name": "New Year Transportation",
        "url": "https://codeforces.com/problemset/problem/500/A",
        "source": "Codeforces",
        "brief": "Follow portals to a target cell.",
        "code": "pos+=jump[pos];",
        "topics": "dfs and similar, graphs, implementation"
      },
      {
        "name": "Two Buttons",
        "url": "https://codeforces.com/problemset/problem/520/B",
        "source": "Codeforces",
        "brief": "Reach a number by doubling or subtracting one.",
        "code": "q.push({x,steps});",
        "topics": "dfs and similar, graphs, greedy, implementation, math, shortest paths"
      },
      {
        "name": "Love Triangle",
        "url": "https://codeforces.com/problemset/problem/939/A",
        "source": "Codeforces",
        "brief": "Find a directed three-person cycle.",
        "code": "int next=f[f[f[i]]];",
        "topics": "graphs"
      },
      {
        "name": "Gold Rush",
        "url": "https://codeforces.com/problemset/problem/1829/D",
        "source": "Codeforces",
        "brief": "Test reachability under repeated third splits.",
        "code": "if (n%3==0) visit(n/3);",
        "topics": "brute force, dfs and similar, dp, implementation"
      },
      {
        "name": "DZY Loves Chessboard",
        "url": "https://codeforces.com/problemset/problem/445/A",
        "source": "Codeforces",
        "brief": "Color neighboring empty board cells differently.",
        "code": "char color=(r+c)%2?'B':'W';",
        "topics": "dfs and similar, implementation"
      },
      {
        "name": "The Lakes",
        "url": "https://codeforces.com/problemset/problem/1829/E",
        "source": "Codeforces",
        "brief": "Find the largest connected lake by volume.",
        "code": "volume+=grid[r][c];",
        "topics": "dfs and similar, dsu, graphs, implementation"
      },
      {
        "name": "Rumor",
        "url": "https://codeforces.com/problemset/problem/893/C",
        "source": "Codeforces",
        "brief": "Minimize the cost of spreading a rumor.",
        "code": "cost=min(cost,price[v]);",
        "topics": "dfs and similar, graphs, greedy"
      },
      {
        "name": "News Distribution",
        "url": "https://codeforces.com/problemset/problem/1167/C",
        "source": "Codeforces",
        "brief": "Count reachable friends in overlapping groups.",
        "code": "parent[find(a)]=find(b);",
        "topics": "dfs and similar, dsu, graphs"
      },
      {
        "name": "Cyclic Components",
        "url": "https://codeforces.com/problemset/problem/977/E",
        "source": "Codeforces",
        "brief": "Count components that form simple cycles.",
        "code": "ok &= adj[v].size()==2;",
        "topics": "dfs and similar, dsu, graphs"
      },
      {
        "name": "Maze",
        "url": "https://codeforces.com/problemset/problem/377/A",
        "source": "Codeforces",
        "brief": "Block cells while preserving maze connectivity.",
        "code": "grid[r][c]='X';",
        "topics": "dfs and similar"
      }
    ]
  },
  {
    "title": "Rooted trees",
    "topic": "Depth and subtree sizes",
    "items": [
      {
        "name": "Party",
        "url": "https://codeforces.com/problemset/problem/115/A",
        "source": "Codeforces",
        "brief": "Find the deepest chain of managers.",
        "code": "depth[v]=depth[parent[v]]+1;",
        "topics": "dfs and similar, graphs, trees"
      },
      {
        "name": "Sum in Binary Tree",
        "url": "https://codeforces.com/problemset/problem/1843/C",
        "source": "Codeforces",
        "brief": "Sum labels on the way to the root.",
        "code": "v/=2;",
        "topics": "bitmasks, combinatorics, math, trees"
      },
      {
        "name": "Kefa and Park",
        "url": "https://codeforces.com/problemset/problem/580/C",
        "source": "Codeforces",
        "brief": "Count leaves reachable under a consecutive cat limit.",
        "code": "run=cat[v]?run+1:0;",
        "topics": "dfs and similar, graphs, trees"
      },
      {
        "name": "White-Black Balanced Subtrees",
        "url": "https://codeforces.com/problemset/problem/1676/G",
        "source": "Codeforces",
        "brief": "Count subtrees with equal color totals.",
        "code": "balance[v]+=balance[child];",
        "topics": "dfs and similar, dp, graphs, trees"
      },
      {
        "name": "Apple Tree",
        "url": "https://codeforces.com/problemset/problem/1843/D",
        "source": "Codeforces",
        "brief": "Count pairs of possible leaf destinations.",
        "code": "long long pairs=1LL*leaves[x]*leaves[y];",
        "topics": "combinatorics, dfs and similar, dp, math, trees"
      },
      {
        "name": "Mahmoud and Ehab and the bipartiteness",
        "url": "https://codeforces.com/problemset/problem/862/B",
        "source": "Codeforces",
        "brief": "Count additional edges preserving bipartiteness.",
        "code": "long long pairs=1LL*black*white;",
        "topics": "dfs and similar, graphs, trees"
      },
      {
        "name": "Journey",
        "url": "https://codeforces.com/problemset/problem/839/C",
        "source": "Codeforces",
        "brief": "Compute expected random journey length.",
        "code": "double chance=1.0/children;",
        "topics": "dfs and similar, dp, graphs, probabilities, trees"
      },
      {
        "name": "Valid BFS?",
        "url": "https://codeforces.com/problemset/problem/1037/D",
        "source": "Codeforces",
        "brief": "Validate a proposed breadth-first traversal.",
        "code": "sort(adj[v].begin(),adj[v].end(),byRank);",
        "topics": "dfs and similar, graphs, shortest paths, trees"
      },
      {
        "name": "Linova and Kingdom",
        "url": "https://codeforces.com/problemset/problem/1336/A",
        "source": "Codeforces",
        "brief": "Select industrial cities to maximize happiness.",
        "code": "int gain=depth[v]-size[v]+1;",
        "topics": "dfs and similar, dp, greedy, sortings, trees"
      },
      {
        "name": "Distance in Tree",
        "url": "https://codeforces.com/problemset/problem/161/D",
        "source": "Codeforces",
        "brief": "Count pairs at an exact distance.",
        "code": "ways+=1LL*dp[u][i]*dp[v][k-i-1];",
        "topics": "dfs and similar, dp, trees"
      }
    ]
  },
  {
    "title": "Range techniques",
    "topic": "Prefixes and segment trees",
    "items": [
      {
        "name": "Ilya and Queries",
        "url": "https://codeforces.com/problemset/problem/313/B",
        "source": "Codeforces",
        "brief": "Count equal adjacent pairs within each query.",
        "code": "pref[i]=pref[i-1]+(s[i]==s[i-1]);",
        "topics": "Prefix sums"
      },
      {
        "name": "Odd Queries",
        "url": "https://codeforces.com/problemset/problem/1807/D",
        "source": "Codeforces",
        "brief": "Test sum parity after a hypothetical replacement.",
        "code": "long long total=sum-old+1LL*(r-l+1)*k;",
        "topics": "data structures, implementation"
      },
      {
        "name": "Little Girl and Maximum Sum",
        "url": "https://codeforces.com/problemset/problem/276/C",
        "source": "Codeforces",
        "brief": "Rearrange values to maximize total query sums.",
        "code": "++diff[l]; --diff[r+1];",
        "topics": "data structures, greedy, implementation, sortings"
      },
      {
        "name": "Xenia and Bit Operations",
        "url": "https://codeforces.com/problemset/problem/339/D",
        "source": "Codeforces",
        "brief": "Update leaves under alternating OR and XOR.",
        "code": "tree[v]=useOr?(a|b):(a^b);",
        "topics": "data structures, trees"
      },
      {
        "name": "Greg and Array",
        "url": "https://codeforces.com/problemset/problem/295/A",
        "source": "Codeforces",
        "brief": "Apply batches of range increments.",
        "code": "delta[l]+=x; delta[r+1]-=x;",
        "topics": "data structures, implementation"
      },
      {
        "name": "Ant colony",
        "url": "https://codeforces.com/problemset/problem/474/F",
        "source": "Codeforces",
        "brief": "Count elements unequal to their interval GCD.",
        "code": "int g=gcd(left,right);",
        "topics": "data structures, math, number theory"
      },
      {
        "name": "Sereja and Brackets",
        "url": "https://codeforces.com/problemset/problem/380/C",
        "source": "Codeforces",
        "brief": "Query the longest balanced bracket subsequence.",
        "code": "int matches=min(left.open,right.close);",
        "topics": "data structures, schedules"
      },
      {
        "name": "Circular RMQ",
        "url": "https://codeforces.com/problemset/problem/52/C",
        "source": "Codeforces",
        "brief": "Support circular increments and range minima.",
        "code": "lazy[v]+=delta;",
        "topics": "data structures"
      },
      {
        "name": "XOR on Segment",
        "url": "https://codeforces.com/problemset/problem/242/E",
        "source": "Codeforces",
        "brief": "Apply XOR updates and query interval sums.",
        "code": "lazy[v]^=mask;",
        "topics": "bitmasks, data structures"
      },
      {
        "name": "Pashmak and Parmida's problem",
        "url": "https://codeforces.com/problemset/problem/459/D",
        "source": "Codeforces",
        "brief": "Count prefix and suffix frequency inversions.",
        "code": "int count=query(freq-1);",
        "topics": "data structures, divide and conquer, sortings"
      }
    ]
  },
  {
    "title": "Backtracking",
    "topic": "Recursion and construction",
    "items": [
      {
        "name": "Gray Code",
        "url": "https://cses.fi/problemset/task/2205/",
        "source": "CSES",
        "brief": "Generate binary codes differing by one bit.",
        "code": "int gray=i^(i>>1);",
        "topics": "Binary reflection"
      },
      {
        "name": "Tower of Hanoi",
        "url": "https://cses.fi/problemset/task/2165/",
        "source": "CSES",
        "brief": "Print a minimum disk transfer sequence.",
        "code": "moveDisks(n-1,from,aux,to);",
        "topics": "Recursive moves"
      },
      {
        "name": "Chessboard and Queens",
        "url": "https://cses.fi/problemset/task/1624/",
        "source": "CSES",
        "brief": "Place eight nonattacking queens with blocked cells.",
        "code": "bool blocked=col[c]||diag[r+c]||anti[r-c+7];",
        "topics": "Backtracking"
      },
      {
        "name": "Raab Game I",
        "url": "https://cses.fi/problemset/task/3399/",
        "source": "CSES",
        "brief": "Construct card orders matching two scores.",
        "code": "iota(order.begin(),order.end(),1);",
        "topics": "Permutation construction"
      },
      {
        "name": "Mex Grid Construction",
        "url": "https://cses.fi/problemset/task/3419/",
        "source": "CSES",
        "brief": "Fill cells using missing values above and to the left.",
        "code": "while (used.count(mex)) ++mex;",
        "topics": "Mex"
      },
      {
        "name": "Knight Moves Grid",
        "url": "https://cses.fi/problemset/task/3217/",
        "source": "CSES",
        "brief": "Calculate minimum knight moves across a board.",
        "code": "queue<pair<int,int>> q;",
        "topics": "Grid BFS"
      },
      {
        "name": "Grid Coloring I",
        "url": "https://cses.fi/problemset/task/3311/",
        "source": "CSES",
        "brief": "Recolor cells while keeping neighbors different.",
        "code": "if (c!=above && c!=left && c!=old) break;",
        "topics": "Greedy coloring"
      },
      {
        "name": "String Reorder",
        "url": "https://cses.fi/problemset/task/1743/",
        "source": "CSES",
        "brief": "Reorder characters without adjacent duplicates.",
        "code": "int digits=to_string(x).size();",
        "topics": "Frequency heap"
      },
      {
        "name": "Knight's Tour",
        "url": "https://cses.fi/problemset/task/1689/",
        "source": "CSES",
        "brief": "Construct a knight tour from a given square.",
        "code": "priority_queue<pair<int,char>> pq;",
        "topics": "Backtracking"
      },
      {
        "name": "Grid Path Description",
        "url": "https://cses.fi/problemset/task/1625/",
        "source": "CSES",
        "brief": "Count self-avoiding paths matching a direction pattern.",
        "code": "visited[r][c]=true;",
        "topics": "Pruned DFS"
      }
    ]
  },
  {
    "title": "Ordered containers",
    "topic": "Sorting and event sweeps",
    "items": [
      {
        "name": "Concert Tickets",
        "url": "https://cses.fi/problemset/task/1091/",
        "source": "CSES",
        "brief": "Sell the most expensive affordable ticket.",
        "code": "auto it=tickets.upper_bound(budget);",
        "topics": "Multiset predecessor"
      },
      {
        "name": "Restaurant Customers",
        "url": "https://cses.fi/problemset/task/1619/",
        "source": "CSES",
        "brief": "Find peak restaurant occupancy.",
        "code": "events.emplace_back(arrival,1);",
        "topics": "Sweep line"
      },
      {
        "name": "Missing Coin Sum",
        "url": "https://cses.fi/problemset/task/2183/",
        "source": "CSES",
        "brief": "Find the smallest unreachable coin sum.",
        "code": "if (x>reach+1) break;",
        "topics": "Greedy coverage"
      },
      {
        "name": "Collecting Numbers",
        "url": "https://cses.fi/problemset/task/2216/",
        "source": "CSES",
        "brief": "Count passes needed to collect numbers in order.",
        "code": "if (pos[x]<pos[x-1]) ++rounds;",
        "topics": "Inverse permutation"
      },
      {
        "name": "Collecting Numbers II",
        "url": "https://cses.fi/problemset/task/2217/",
        "source": "CSES",
        "brief": "Maintain collection passes after swaps.",
        "code": "swap(pos[x],pos[y]);",
        "topics": "Local updates"
      },
      {
        "name": "Towers",
        "url": "https://cses.fi/problemset/task/1073/",
        "source": "CSES",
        "brief": "Stack cubes into the minimum number of towers.",
        "code": "auto it=tops.upper_bound(x);",
        "topics": "Patience sorting"
      },
      {
        "name": "Traffic Lights",
        "url": "https://cses.fi/problemset/task/1163/",
        "source": "CSES",
        "brief": "Report the longest gap after each light insertion.",
        "code": "auto right=lights.lower_bound(x);",
        "topics": "Ordered gaps"
      },
      {
        "name": "Room Allocation",
        "url": "https://cses.fi/problemset/task/1164/",
        "source": "CSES",
        "brief": "Allocate rooms without overlapping stays.",
        "code": "priority_queue<pair<int,int>> rooms;",
        "topics": "Priority queue"
      },
      {
        "name": "Tasks and Deadlines",
        "url": "https://cses.fi/problemset/task/1630/",
        "source": "CSES",
        "brief": "Order tasks to maximize deadline rewards.",
        "code": "reward+=deadline-time;",
        "topics": "Shortest job first"
      },
      {
        "name": "Movie Festival II",
        "url": "https://cses.fi/problemset/task/1632/",
        "source": "CSES",
        "brief": "Schedule movies across several viewers.",
        "code": "auto it=ends.upper_bound(start);",
        "topics": "Multiset scheduling"
      }
    ]
  },
  {
    "title": "Windows and sums",
    "topic": "Sliding windows",
    "items": [
      {
        "name": "Playlist",
        "url": "https://cses.fi/problemset/task/1141/",
        "source": "CSES",
        "brief": "Find the longest playlist without repeats.",
        "code": "left=max(left,last[x]+1);",
        "topics": "Sliding window"
      },
      {
        "name": "Distinct Values Subarrays",
        "url": "https://cses.fi/problemset/task/3420/",
        "source": "CSES",
        "brief": "Count subarrays with unique elements.",
        "code": "ans+=r-l+1;",
        "topics": "Last occurrence"
      },
      {
        "name": "Sum of Three Values",
        "url": "https://cses.fi/problemset/task/1641/",
        "source": "CSES",
        "brief": "Find three positions summing to a target.",
        "code": "long long need=target-a[i];",
        "topics": "Sorting and pointers"
      },
      {
        "name": "Sum of Four Values",
        "url": "https://cses.fi/problemset/task/1642/",
        "source": "CSES",
        "brief": "Find four distinct positions with a target sum.",
        "code": "map<long long,pair<int,int>> pairs;",
        "topics": "Pair sums"
      },
      {
        "name": "Nearest Smaller Values",
        "url": "https://cses.fi/problemset/task/1645/",
        "source": "CSES",
        "brief": "Locate the nearest smaller value to the left.",
        "code": "while (!st.empty() && a[st.top()]>=x) st.pop();",
        "topics": "Monotonic stack"
      },
      {
        "name": "Subarray Sums II",
        "url": "https://cses.fi/problemset/task/1661/",
        "source": "CSES",
        "brief": "Count target sums with negative elements allowed.",
        "code": "ans+=freq[pref-target];",
        "topics": "Prefix frequency"
      },
      {
        "name": "Distinct Values Subarrays II",
        "url": "https://cses.fi/problemset/task/2428/",
        "source": "CSES",
        "brief": "Count intervals with at most k distinct values.",
        "code": "if (--freq[x]==0) freq.erase(x);",
        "topics": "Two pointers"
      },
      {
        "name": "Maximum Subarray Sum II",
        "url": "https://cses.fi/problemset/task/1644/",
        "source": "CSES",
        "brief": "Maximize subarray sum within length limits.",
        "code": "best=max(best,pref[r]-*starts.begin());",
        "topics": "Prefix multiset"
      },
      {
        "name": "Sliding Window Sum",
        "url": "https://cses.fi/problemset/task/3220/",
        "source": "CSES",
        "brief": "Compute sums of fixed-length windows.",
        "code": "sum+=a[i]-a[i-k];",
        "topics": "Rolling sum"
      },
      {
        "name": "Sliding Window Minimum",
        "url": "https://cses.fi/problemset/task/3221/",
        "source": "CSES",
        "brief": "Find the minimum in each window.",
        "code": "deque<int> candidates;",
        "topics": "Monotonic deque"
      }
    ]
  },
  {
    "title": "Window statistics",
    "topic": "Frequency and order statistics",
    "items": [
      {
        "name": "Sliding Window Xor",
        "url": "https://cses.fi/problemset/task/3426/",
        "source": "CSES",
        "brief": "Compute rolling XOR values.",
        "code": "value^=a[i]^a[i-k];",
        "topics": "Rolling XOR"
      },
      {
        "name": "Sliding Window Or",
        "url": "https://cses.fi/problemset/task/3405/",
        "source": "CSES",
        "brief": "Compute bitwise OR across each window.",
        "code": "if (count[b]) value|=1U<<b;",
        "topics": "Bit counts"
      },
      {
        "name": "Sliding Window Distinct Values",
        "url": "https://cses.fi/problemset/task/3222/",
        "source": "CSES",
        "brief": "Count distinct values per window.",
        "code": "if (++freq[x]==1) ++distinct;",
        "topics": "Frequency map"
      },
      {
        "name": "Sliding Window Mode",
        "url": "https://cses.fi/problemset/task/3224/",
        "source": "CSES",
        "brief": "Report the most frequent value per window.",
        "code": "set<pair<int,int>> ranks;",
        "topics": "Ordered frequencies"
      },
      {
        "name": "Sliding Window Mex",
        "url": "https://cses.fi/problemset/task/3219/",
        "source": "CSES",
        "brief": "Track the smallest missing nonnegative integer.",
        "code": "int mex=*missing.begin();",
        "topics": "Missing values"
      },
      {
        "name": "Sliding Window Inversions",
        "url": "https://cses.fi/problemset/task/3223/",
        "source": "CSES",
        "brief": "Count inversions in each window.",
        "code": "inversions+=size-query(rank);",
        "topics": "Fenwick tree"
      },
      {
        "name": "Nested Ranges Check",
        "url": "https://cses.fi/problemset/task/2168/",
        "source": "CSES",
        "brief": "Identify containing and contained intervals.",
        "code": "far=max(far,r);",
        "topics": "Sorted endpoints"
      },
      {
        "name": "Nested Ranges Count",
        "url": "https://cses.fi/problemset/task/2169/",
        "source": "CSES",
        "brief": "Count nested ranges for each interval.",
        "code": "auto rank=lower_bound(ends.begin(),ends.end(),r);",
        "topics": "Coordinate compression"
      },
      {
        "name": "Josephus Problem I",
        "url": "https://cses.fi/problemset/task/2162/",
        "source": "CSES",
        "brief": "Simulate elimination of every second person.",
        "code": "q.push(q.front()); q.pop();",
        "topics": "Queue simulation"
      },
      {
        "name": "Josephus Problem II",
        "url": "https://cses.fi/problemset/task/2163/",
        "source": "CSES",
        "brief": "Report elimination order with a variable step.",
        "code": "pos=(pos+k)%remaining;",
        "topics": "Order statistics"
      }
    ]
  },
  {
    "title": "Grid and interval DP",
    "topic": "State design",
    "items": [
      {
        "name": "Counting Towers",
        "url": "https://cses.fi/problemset/task/2413/",
        "source": "CSES",
        "brief": "Count towers built from rectangular blocks.",
        "code": "long long joined=(2*a+b)%mod;",
        "topics": "Profile DP"
      },
      {
        "name": "Longest Common Subsequence",
        "url": "https://cses.fi/problemset/task/3403/",
        "source": "CSES",
        "brief": "Recover a longest common subsequence.",
        "code": "if (a[i-1]==b[j-1]) dp[i][j]=dp[i-1][j-1]+1;",
        "topics": "Sequence alignment"
      },
      {
        "name": "Rectangle Cutting",
        "url": "https://cses.fi/problemset/task/1744/",
        "source": "CSES",
        "brief": "Cut a rectangle into squares in minimum moves.",
        "code": "best=min(best,1+dp[k][w]+dp[h-k][w]);",
        "topics": "Rectangle DP"
      },
      {
        "name": "Minimal Grid Path",
        "url": "https://cses.fi/problemset/task/3359/",
        "source": "CSES",
        "brief": "Construct the lexicographically smallest grid path.",
        "code": "char next=min(down,right);",
        "topics": "Greedy frontier"
      },
      {
        "name": "Removal Game",
        "url": "https://cses.fi/problemset/task/1097/",
        "source": "CSES",
        "brief": "Maximize first-player score when removing endpoints.",
        "code": "dp[l][r]=max(a[l]-dp[l+1][r],a[r]-dp[l][r-1]);",
        "topics": "Interval DP"
      },
      {
        "name": "Two Sets II",
        "url": "https://cses.fi/problemset/task/1093/",
        "source": "CSES",
        "brief": "Count equal-sum partitions.",
        "code": "for (int j=sum;j>=x;--j) dp[j]=(dp[j]+dp[j-x])%mod;",
        "topics": "Subset sum"
      },
      {
        "name": "Mountain Range",
        "url": "https://cses.fi/problemset/task/3314/",
        "source": "CSES",
        "brief": "Maximize mountains visited under glide constraints.",
        "code": "stack<int> peaks;",
        "topics": "Monotonic stack"
      },
      {
        "name": "Projects",
        "url": "https://cses.fi/problemset/task/1140/",
        "source": "CSES",
        "brief": "Select nonoverlapping projects for maximum reward.",
        "code": "auto it=lower_bound(ends.begin(),ends.end(),start);",
        "topics": "Weighted scheduling"
      },
      {
        "name": "Highway Bypass",
        "url": "https://www.iarcs.org.in/inoi/2014/inoi2014/inoi2014-qpaper.pdf#page=3",
        "source": "INOI",
        "brief": "Count grid routes with a limit on consecutive straight moves.",
        "code": "vector<array<int,2>> dp(limit+1);",
        "topics": "Directional grid DP"
      },
      {
        "name": "Increasing Subsequence II",
        "url": "https://cses.fi/problemset/task/1748/",
        "source": "CSES",
        "brief": "Count strictly increasing subsequences.",
        "code": "int ways=1+query(rank-1);",
        "topics": "Fenwick DP"
      }
    ]
  },
  {
    "title": "Graph foundations",
    "topic": "Components and path reconstruction",
    "items": [
      {
        "name": "Counting Rooms",
        "url": "https://cses.fi/problemset/task/1192/",
        "source": "CSES",
        "brief": "Count connected regions of floor tiles.",
        "code": "queue<pair<int,int>> cells;",
        "topics": "Flood fill"
      },
      {
        "name": "Labyrinth",
        "url": "https://cses.fi/problemset/task/1193/",
        "source": "CSES",
        "brief": "Reconstruct a shortest escape path through a maze.",
        "code": "parent[nr][nc]=direction;",
        "topics": "Grid BFS"
      },
      {
        "name": "Building Roads",
        "url": "https://cses.fi/problemset/task/1666/",
        "source": "CSES",
        "brief": "Connect all towns with minimum new roads.",
        "code": "roots.push_back(v);",
        "topics": "Components"
      },
      {
        "name": "Message Route",
        "url": "https://cses.fi/problemset/task/1667/",
        "source": "CSES",
        "brief": "Find a shortest chain of message relays.",
        "code": "parent[v]=u; q.push(v);",
        "topics": "BFS"
      },
      {
        "name": "Building Teams",
        "url": "https://cses.fi/problemset/task/1668/",
        "source": "CSES",
        "brief": "Assign two teams separating every friendship.",
        "code": "color[v]=1-color[u];",
        "topics": "Bipartite coloring"
      },
      {
        "name": "Round Trip",
        "url": "https://cses.fi/problemset/task/1669/",
        "source": "CSES",
        "brief": "Exhibit a cycle in an undirected graph.",
        "code": "if (v==parent) continue;",
        "topics": "Undirected DFS"
      },
      {
        "name": "Monsters",
        "url": "https://cses.fi/problemset/task/1194/",
        "source": "CSES",
        "brief": "Escape before monsters can intercept you.",
        "code": "if (time+1<monster[nr][nc]) q.push({nr,nc});",
        "topics": "Multi-source BFS"
      },
      {
        "name": "Round Trip II",
        "url": "https://cses.fi/problemset/task/1678/",
        "source": "CSES",
        "brief": "Find a directed cycle.",
        "code": "if (color[v]==1) cycle=true;",
        "topics": "DFS colors"
      },
      {
        "name": "Course Schedule",
        "url": "https://cses.fi/problemset/task/1679/",
        "source": "CSES",
        "brief": "Order courses after prerequisites.",
        "code": "if (--degree[v]==0) q.push(v);",
        "topics": "Topological sort"
      },
      {
        "name": "Game Routes",
        "url": "https://cses.fi/problemset/task/1681/",
        "source": "CSES",
        "brief": "Count routes through an acyclic graph.",
        "code": "ways[v]=(ways[v]+ways[u])%mod;",
        "topics": "DAG path counting"
      }
    ]
  },
  {
    "title": "Weighted paths",
    "topic": "Dijkstra and relaxation",
    "items": [
      {
        "name": "Shortest Routes I",
        "url": "https://cses.fi/problemset/task/1671/",
        "source": "CSES",
        "brief": "Compute shortest distances from one city.",
        "code": "pq.emplace(dist[v],v);",
        "topics": "Dijkstra"
      },
      {
        "name": "Shortest Routes II",
        "url": "https://cses.fi/problemset/task/1672/",
        "source": "CSES",
        "brief": "Answer shortest distance queries between arbitrary cities.",
        "code": "d[i][j]=min(d[i][j],d[i][k]+d[k][j]);",
        "topics": "Floyd–Warshall"
      },
      {
        "name": "Free Ticket",
        "url": "https://www.iarcs.org.in/inoi/2014/inoi2014/inoi2014-qpaper.pdf#page=5",
        "source": "INOI",
        "brief": "Maximize the cheapest fare between a pair of cities.",
        "code": "best=max(best,dist[i][j]);",
        "topics": "Graph diameter"
      },
      {
        "name": "Flight Discount",
        "url": "https://cses.fi/problemset/task/1195/",
        "source": "CSES",
        "brief": "Minimize travel cost with a single half-price ticket.",
        "code": "long long offer=from[u]+w/2+to[v];",
        "topics": "Layered shortest paths"
      },
      {
        "name": "High Score",
        "url": "https://cses.fi/problemset/task/1673/",
        "source": "CSES",
        "brief": "Maximize score or detect unbounded gain.",
        "code": "score[v]=max(score[v],score[u]+w);",
        "topics": "Bellman–Ford"
      },
      {
        "name": "Cycle Finding",
        "url": "https://cses.fi/problemset/task/1197/",
        "source": "CSES",
        "brief": "Exhibit a negative cycle.",
        "code": "if (d[v]>d[u]+w) parent[v]=u;",
        "topics": "Negative cycles"
      },
      {
        "name": "Flight Routes",
        "url": "https://cses.fi/problemset/task/1196/",
        "source": "CSES",
        "brief": "List the k cheapest flight routes.",
        "code": "if (++popped[u]>k) continue;",
        "topics": "K shortest paths"
      },
      {
        "name": "Longest Flight Route",
        "url": "https://cses.fi/problemset/task/1680/",
        "source": "CSES",
        "brief": "Reconstruct the longest route in a DAG.",
        "code": "length[v]=max(length[v],length[u]+1);",
        "topics": "Longest path DP"
      },
      {
        "name": "Investigation",
        "url": "https://cses.fi/problemset/task/1202/",
        "source": "CSES",
        "brief": "Count shortest paths and their minimum and maximum edge counts.",
        "code": "ways[v]=(ways[v]+ways[u])%mod;",
        "topics": "Dijkstra and DP"
      },
      {
        "name": "Dijkstra?",
        "url": "https://codeforces.com/problemset/problem/20/C",
        "source": "Codeforces",
        "brief": "Print a shortest weighted path between endpoint cities.",
        "code": "reverse(path.begin(),path.end());",
        "topics": "Path reconstruction"
      }
    ]
  },
  {
    "title": "Connectivity",
    "topic": "DSU and strongly connected components",
    "items": [
      {
        "name": "Road Reparation",
        "url": "https://cses.fi/problemset/task/1675/",
        "source": "CSES",
        "brief": "Minimize the cost of connecting all cities.",
        "code": "sort(edges.begin(),edges.end());",
        "topics": "Kruskal"
      },
      {
        "name": "Road Construction",
        "url": "https://cses.fi/problemset/task/1676/",
        "source": "CSES",
        "brief": "Track component count and largest size as edges arrive.",
        "code": "size[a]+=size[b];",
        "topics": "Union by size"
      },
      {
        "name": "Flight Routes Check",
        "url": "https://cses.fi/problemset/task/1682/",
        "source": "CSES",
        "brief": "Test mutual reachability and give a counterexample.",
        "code": "reverseGraph[v].push_back(u);",
        "topics": "Reverse traversal"
      },
      {
        "name": "Planets and Kingdoms",
        "url": "https://cses.fi/problemset/task/1683/",
        "source": "CSES",
        "brief": "Label all strongly connected kingdoms.",
        "code": "order.push_back(u);",
        "topics": "Kosaraju"
      },
      {
        "name": "Giant Pizza",
        "url": "https://cses.fi/problemset/task/1684/",
        "source": "CSES",
        "brief": "Satisfy pizza topping clauses or prove impossibility.",
        "code": "adj[a^1].push_back(b);",
        "topics": "2-SAT"
      },
      {
        "name": "Coin Collector",
        "url": "https://cses.fi/problemset/task/1686/",
        "source": "CSES",
        "brief": "Collect maximum coins along a directed walk.",
        "code": "weight[component[v]]+=coins[v];",
        "topics": "Condensation DAG"
      },
      {
        "name": "Necessary Roads",
        "url": "https://cses.fi/problemset/task/2076/",
        "source": "CSES",
        "brief": "Identify bridges in a road network.",
        "code": "if (low[v]>tin[u]) bridges.emplace_back(u,v);",
        "topics": "Bridges"
      },
      {
        "name": "Necessary Cities",
        "url": "https://cses.fi/problemset/task/2077/",
        "source": "CSES",
        "brief": "Identify articulation points.",
        "code": "if (parent!=-1 && low[v]>=tin[u]) cut[u]=true;",
        "topics": "Articulation points"
      },
      {
        "name": "Reachable Nodes",
        "url": "https://cses.fi/problemset/task/2138/",
        "source": "CSES",
        "brief": "Count reachable vertices per starting point.",
        "code": "reach[u]|=reach[v];",
        "topics": "Bitset DP"
      },
      {
        "name": "Reachability Queries",
        "url": "https://cses.fi/problemset/task/2143/",
        "source": "CSES",
        "brief": "Answer directed reachability queries.",
        "code": "bool found=reach[a].test(b);",
        "topics": "SCC and bitsets"
      }
    ]
  },
  {
    "title": "Tree metrics",
    "topic": "Binary lifting and rerooting",
    "items": [
      {
        "name": "Subordinates",
        "url": "https://cses.fi/problemset/task/1674/",
        "source": "CSES",
        "brief": "Count descendants for each employee.",
        "code": "size[u]+=size[v];",
        "topics": "Postorder"
      },
      {
        "name": "Tree Matching",
        "url": "https://cses.fi/problemset/task/1130/",
        "source": "CSES",
        "brief": "Choose a maximum set of disjoint tree edges.",
        "code": "take=max(take,base-skipChild+freeChild+1);",
        "topics": "Tree matching DP"
      },
      {
        "name": "Tree Diameter",
        "url": "https://cses.fi/problemset/task/1131/",
        "source": "CSES",
        "brief": "Measure the longest tree path.",
        "code": "auto it=max_element(dist.begin(),dist.end());",
        "topics": "Diameter"
      },
      {
        "name": "Tree Distances I",
        "url": "https://cses.fi/problemset/task/1132/",
        "source": "CSES",
        "brief": "Find each vertex’s farthest distance.",
        "code": "ans[v]=max(fromA[v],fromB[v]);",
        "topics": "Diameter endpoints"
      },
      {
        "name": "Tree Distances II",
        "url": "https://cses.fi/problemset/task/1133/",
        "source": "CSES",
        "brief": "Compute the sum of distances from each vertex.",
        "code": "ans[v]=ans[u]+n-2*size[v];",
        "topics": "Rerooting"
      },
      {
        "name": "Company Queries I",
        "url": "https://cses.fi/problemset/task/1687/",
        "source": "CSES",
        "brief": "Jump a given number of managers upward.",
        "code": "if ((k>>j)&1) v=up[j][v];",
        "topics": "Binary lifting"
      },
      {
        "name": "Company Queries II",
        "url": "https://cses.fi/problemset/task/1688/",
        "source": "CSES",
        "brief": "Find the lowest common manager.",
        "code": "if (up[j][a]!=up[j][b]) a=up[j][a];",
        "topics": "Lowest common ancestor"
      },
      {
        "name": "Distance Queries",
        "url": "https://cses.fi/problemset/task/1135/",
        "source": "CSES",
        "brief": "Answer distance queries on a tree.",
        "code": "int len=depth[a]+depth[b]-2*depth[lca(a,b)];",
        "topics": "Depth and LCA"
      },
      {
        "name": "Planets Queries I",
        "url": "https://cses.fi/problemset/task/1750/",
        "source": "CSES",
        "brief": "Jump through a fixed number of teleporters.",
        "code": "jump[j][v]=jump[j-1][jump[j-1][v]];",
        "topics": "Functional graph jumps"
      },
      {
        "name": "Planets Cycles",
        "url": "https://cses.fi/problemset/task/1751/",
        "source": "CSES",
        "brief": "Count visits before reaching a repeated planet.",
        "code": "len[u]=1+len[next[u]];",
        "topics": "Cycle decomposition"
      }
    ]
  },
  {
    "title": "Dynamic queries",
    "topic": "Fenwick and segment trees",
    "items": [
      {
        "name": "Static Range Minimum Queries",
        "url": "https://cses.fi/problemset/task/1647/",
        "source": "CSES",
        "brief": "Find static interval minima.",
        "code": "int value=min(st[k][l],st[k][r-(1<<k)+1]);",
        "topics": "Sparse table"
      },
      {
        "name": "Dynamic Range Sum Queries",
        "url": "https://cses.fi/problemset/task/1648/",
        "source": "CSES",
        "brief": "Support point assignments and range sums.",
        "code": "for (int i=p;i<=n;i+=i&-i) bit[i]+=delta;",
        "topics": "Fenwick tree"
      },
      {
        "name": "Dynamic Range Minimum Queries",
        "url": "https://cses.fi/problemset/task/1649/",
        "source": "CSES",
        "brief": "Maintain interval minima under updates.",
        "code": "tree[v]=min(tree[2*v],tree[2*v+1]);",
        "topics": "Segment tree"
      },
      {
        "name": "Range Xor Queries",
        "url": "https://cses.fi/problemset/task/1650/",
        "source": "CSES",
        "brief": "Answer range XOR queries.",
        "code": "auto value=pref[r]^pref[l-1];",
        "topics": "Prefix XOR"
      },
      {
        "name": "Range Update Queries",
        "url": "https://cses.fi/problemset/task/1651/",
        "source": "CSES",
        "brief": "Add to intervals and read individual positions.",
        "code": "add(l,x); add(r+1,-x);",
        "topics": "Difference array"
      },
      {
        "name": "Forest Queries",
        "url": "https://cses.fi/problemset/task/1652/",
        "source": "CSES",
        "brief": "Count trees within rectangles.",
        "code": "int total=sum[r][c]-sum[t][c]-sum[r][l]+sum[t][l];",
        "topics": "2D prefix sums"
      },
      {
        "name": "Hotel Queries",
        "url": "https://cses.fi/problemset/task/1143/",
        "source": "CSES",
        "brief": "Allocate the first hotel with enough rooms.",
        "code": "if (tree[2*v]>=need) v*=2;",
        "topics": "Tree descent"
      },
      {
        "name": "List Removals",
        "url": "https://cses.fi/problemset/task/1749/",
        "source": "CSES",
        "brief": "Delete elements by current rank.",
        "code": "if (k>leftCount) k-=leftCount;",
        "topics": "Rank selection"
      },
      {
        "name": "Salary Queries",
        "url": "https://cses.fi/problemset/task/1144/",
        "source": "CSES",
        "brief": "Count salaries in a range after changes.",
        "code": "auto it=lower_bound(values.begin(),values.end(),x);",
        "topics": "Coordinate compression"
      },
      {
        "name": "Prefix Sum Queries",
        "url": "https://cses.fi/problemset/task/2166/",
        "source": "CSES",
        "brief": "Maintain maximum interval prefix sums.",
        "code": "best=max(left.best,left.sum+right.best);",
        "topics": "Prefix merge"
      }
    ]
  },
  {
    "title": "Tree path queries",
    "topic": "Euler tours and decomposition",
    "items": [
      {
        "name": "Counting Paths",
        "url": "https://cses.fi/problemset/task/1136/",
        "source": "CSES",
        "brief": "Count how many given paths pass through each node.",
        "code": "int a=lca(u,v); ++delta[u]; ++delta[v]; --delta[a]; if (parent[a]) --delta[parent[a]];",
        "topics": "Path differences"
      },
      {
        "name": "Subtree Queries",
        "url": "https://cses.fi/problemset/task/1137/",
        "source": "CSES",
        "brief": "Maintain subtree sums.",
        "code": "auto sum=query(tout[v])-query(tin[v]-1);",
        "topics": "Euler tour"
      },
      {
        "name": "Path Queries",
        "url": "https://cses.fi/problemset/task/1138/",
        "source": "CSES",
        "brief": "Query changing root-to-node sums.",
        "code": "add(tin[v],x); add(tout[v]+1,-x);",
        "topics": "Root prefix sums"
      },
      {
        "name": "Distinct Colors",
        "url": "https://cses.fi/problemset/task/1139/",
        "source": "CSES",
        "brief": "Count colors in every subtree.",
        "code": "if (a.size()<b.size()) a.swap(b);",
        "topics": "Small-to-large merging"
      },
      {
        "name": "Finding a Centroid",
        "url": "https://cses.fi/problemset/task/2079/",
        "source": "CSES",
        "brief": "Find a node whose removal balances components.",
        "code": "if (size[v]>n/2) return findCentroid(v,u);",
        "topics": "Subtree sizes"
      },
      {
        "name": "Fixed-Length Paths I",
        "url": "https://cses.fi/problemset/task/2080/",
        "source": "CSES",
        "brief": "Count paths of one specified length.",
        "code": "if (d<=k) pairs+=freq[k-d];",
        "topics": "Centroid decomposition"
      },
      {
        "name": "Fixed-Length Paths II",
        "url": "https://cses.fi/problemset/task/2081/",
        "source": "CSES",
        "brief": "Count paths in a length range.",
        "code": "auto low=max(0,k1-d);",
        "topics": "Centroid decomposition"
      },
      {
        "name": "Path Queries II",
        "url": "https://cses.fi/problemset/task/2134/",
        "source": "CSES",
        "brief": "Maintain maximum values along arbitrary paths.",
        "code": "u=parent[head[u]];",
        "topics": "Heavy-light decomposition"
      },
      {
        "name": "Planets Queries II",
        "url": "https://cses.fi/problemset/task/1160/",
        "source": "CSES",
        "brief": "Find minimum teleports between planets.",
        "code": "int offset=(pos[b]-pos[a]+cycle)%cycle;",
        "topics": "Functional graph cycles"
      },
      {
        "name": "Max Flow",
        "url": "https://usaco.org/index.php?page=viewproblem2&cpid=576",
        "source": "USACO Platinum",
        "brief": "Find the busiest vertex among many delivery routes.",
        "code": "int a=lca(u,v); ++delta[u]; ++delta[v]; --delta[a]; if (parent[a]) --delta[parent[a]];",
        "topics": "LCA and path differences"
      }
    ]
  },
  {
    "title": "Modular arithmetic",
    "topic": "Sieve and divisor sums",
    "items": [
      {
        "name": "Josephus Queries",
        "url": "https://cses.fi/problemset/task/2164/",
        "source": "CSES",
        "brief": "Find the kth child eliminated in a circle.",
        "code": "long long half=n/2;",
        "topics": "Josephus recurrence"
      },
      {
        "name": "Exponentiation II",
        "url": "https://cses.fi/problemset/task/1712/",
        "source": "CSES",
        "brief": "Evaluate a power tower modulo a prime.",
        "code": "long long exp=power(b,c,mod-1);",
        "topics": "Fermat reduction"
      },
      {
        "name": "Common Divisors",
        "url": "https://cses.fi/problemset/task/1081/",
        "source": "CSES",
        "brief": "Find the largest divisor shared by two elements.",
        "code": "for (int j=d;j<=limit;j+=d) total+=freq[j];",
        "topics": "Divisor sieve"
      },
      {
        "name": "Sum of Divisors",
        "url": "https://cses.fi/problemset/task/1082/",
        "source": "CSES",
        "brief": "Sum divisor sums up to a large bound.",
        "code": "long long r=n/(n/l);",
        "topics": "Quotient grouping"
      },
      {
        "name": "Divisor Analysis",
        "url": "https://cses.fi/problemset/task/2182/",
        "source": "CSES",
        "brief": "Compute divisor statistics from a factorization.",
        "code": "count=count*(exp+1)%mod;",
        "topics": "Geometric series"
      },
      {
        "name": "Prime Multiples",
        "url": "https://cses.fi/problemset/task/2185/",
        "source": "CSES",
        "brief": "Count multiples of at least one given prime.",
        "code": "if (product<=n/p) product*=p;",
        "topics": "Inclusion-exclusion"
      },
      {
        "name": "Counting Coprime Pairs",
        "url": "https://cses.fi/problemset/task/2417/",
        "source": "CSES",
        "brief": "Count coprime pairs.",
        "code": "ans+=1LL*mu[d]*cnt*(cnt-1)/2;",
        "topics": "Möbius inversion"
      },
      {
        "name": "Next Prime",
        "url": "https://cses.fi/problemset/task/3396/",
        "source": "CSES",
        "brief": "Find the next prime for each input under the given constraints.",
        "code": "while (!isPrime(x)) ++x;",
        "topics": "Primality tests"
      },
      {
        "name": "Digit Queries",
        "url": "https://cses.fi/problemset/task/2431/",
        "source": "CSES",
        "brief": "Locate a digit in the concatenated positive integers.",
        "code": "char digit=to_string(x)[pos];",
        "topics": "Digit blocks"
      },
      {
        "name": "Distinct Values Subsequences",
        "url": "https://cses.fi/problemset/task/3421/",
        "source": "CSES",
        "brief": "Count subsequences with distinct values.",
        "code": "ways=ways*(freq[x]+1)%mod;",
        "topics": "Frequency products"
      }
    ]
  },
  {
    "title": "Combinatorics",
    "topic": "Factorials and symmetry",
    "items": [
      {
        "name": "Binomial Coefficients",
        "url": "https://cses.fi/problemset/task/1079/",
        "source": "CSES",
        "brief": "Evaluate many binomial coefficients.",
        "code": "long long ans=fact[n]*inv[k]%mod*inv[n-k]%mod;",
        "topics": "Modular inverses"
      },
      {
        "name": "Creating Strings II",
        "url": "https://cses.fi/problemset/task/1715/",
        "source": "CSES",
        "brief": "Count distinct rearrangements with repeated letters.",
        "code": "ans=ans*invFact[freq[c]]%mod;",
        "topics": "Multinomial counts"
      },
      {
        "name": "Distributing Apples",
        "url": "https://cses.fi/problemset/task/1716/",
        "source": "CSES",
        "brief": "Count distributions of identical apples.",
        "code": "auto ways=choose(n+m-1,n-1);",
        "topics": "Stars and bars"
      },
      {
        "name": "Christmas Party",
        "url": "https://cses.fi/problemset/task/1717/",
        "source": "CSES",
        "brief": "Count gift exchanges without fixed points.",
        "code": "dp[i]=(i-1)*(dp[i-1]+dp[i-2])%mod;",
        "topics": "Derangements"
      },
      {
        "name": "Bracket Sequences I",
        "url": "https://cses.fi/problemset/task/2064/",
        "source": "CSES",
        "brief": "Count balanced bracket strings.",
        "code": "auto ways=choose(n,n/2);",
        "topics": "Catalan numbers"
      },
      {
        "name": "Bracket Sequences II",
        "url": "https://cses.fi/problemset/task/2187/",
        "source": "CSES",
        "brief": "Count balanced completions of a prefix.",
        "code": "int balance=open-close;",
        "topics": "Reflection principle"
      },
      {
        "name": "Counting Necklaces",
        "url": "https://cses.fi/problemset/task/2209/",
        "source": "CSES",
        "brief": "Count necklaces up to rotation.",
        "code": "int cycles=gcd(n,shift);",
        "topics": "Burnside’s lemma"
      },
      {
        "name": "Counting Grids",
        "url": "https://cses.fi/problemset/task/2210/",
        "source": "CSES",
        "brief": "Count square grid colorings up to rotation.",
        "code": "long long cells=1LL*n*n;",
        "topics": "Rotational symmetry"
      },
      {
        "name": "Eulerian Subgraphs",
        "url": "https://cses.fi/problemset/task/2078/",
        "source": "CSES",
        "brief": "Count edge subsets with even degrees.",
        "code": "int freeEdges=m-n+components;",
        "topics": "Cycle space"
      },
      {
        "name": "And Subset Count",
        "url": "https://cses.fi/problemset/task/3141/",
        "source": "CSES",
        "brief": "Count subsets by bitwise AND.",
        "code": "count[mask]+=count[mask|(1<<i)];",
        "topics": "Subset transforms"
      }
    ]
  },
  {
    "title": "Probability and games",
    "topic": "Expectation and winning states",
    "items": [
      {
        "name": "Dice Probability",
        "url": "https://cses.fi/problemset/task/1725/",
        "source": "CSES",
        "brief": "Compute the probability of a dice sum in a range.",
        "code": "dp[i][s]+=dp[i-1][s-face]/6.0L;",
        "topics": "Probability DP"
      },
      {
        "name": "Moving Robots",
        "url": "https://cses.fi/problemset/task/1726/",
        "source": "CSES",
        "brief": "Find the expected number of empty squares.",
        "code": "next[v]+=prob[u]/degree[u];",
        "topics": "Markov transitions"
      },
      {
        "name": "Candy Lottery",
        "url": "https://cses.fi/problemset/task/1727/",
        "source": "CSES",
        "brief": "Compute the expected maximum prize.",
        "code": "long double cdf=powl(x/(long double)k,n);",
        "topics": "Cumulative probabilities"
      },
      {
        "name": "Inversion Probability",
        "url": "https://cses.fi/problemset/task/1728/",
        "source": "CSES",
        "brief": "Compute the expected inversion count.",
        "code": "long double chance=favorable/(1.0L*a*b);",
        "topics": "Linearity of expectation"
      },
      {
        "name": "Stick Game",
        "url": "https://cses.fi/problemset/task/1729/",
        "source": "CSES",
        "brief": "Determine winning pile sizes for a set of moves.",
        "code": "if (s>=x && !win[s-x]) win[s]=true;",
        "topics": "Game DP"
      },
      {
        "name": "Nim Game I",
        "url": "https://cses.fi/problemset/task/1730/",
        "source": "CSES",
        "brief": "Find the winner under standard Nim rules.",
        "code": "nim^=x;",
        "topics": "Nim sum"
      },
      {
        "name": "Nim Game II",
        "url": "https://cses.fi/problemset/task/1098/",
        "source": "CSES",
        "brief": "Analyze Nim with limited removals.",
        "code": "nim^=x%4;",
        "topics": "Modular Nim"
      },
      {
        "name": "Stair Game",
        "url": "https://cses.fi/problemset/task/1099/",
        "source": "CSES",
        "brief": "Determine the winner when moving coins down stairs.",
        "code": "if (i%2) nim^=pile[i];",
        "topics": "Parity and XOR"
      },
      {
        "name": "Grundy's Game",
        "url": "https://cses.fi/problemset/task/2207/",
        "source": "CSES",
        "brief": "Analyze unequal pile splitting.",
        "code": "seen.insert(grundy[i]^grundy[n-i]);",
        "topics": "Grundy numbers"
      },
      {
        "name": "Another Game",
        "url": "https://cses.fi/problemset/task/2208/",
        "source": "CSES",
        "brief": "Determine the winner under simultaneous pile reductions.",
        "code": "odd+=(x&1);",
        "topics": "Pile parity"
      }
    ]
  },
  {
    "title": "Pattern matching",
    "topic": "Prefix functions and tries",
    "items": [
      {
        "name": "String Matching",
        "url": "https://cses.fi/problemset/task/1753/",
        "source": "CSES",
        "brief": "Count occurrences including overlaps.",
        "code": "while (j && s[i]!=s[j]) j=pi[j-1];",
        "topics": "KMP"
      },
      {
        "name": "Finding Borders",
        "url": "https://cses.fi/problemset/task/1732/",
        "source": "CSES",
        "brief": "Find prefixes that are also suffixes.",
        "code": "for(int k=pi[n-1];k;k=pi[k-1]) borders.push_back(k);",
        "topics": "Border chain"
      },
      {
        "name": "Finding Periods",
        "url": "https://cses.fi/problemset/task/1733/",
        "source": "CSES",
        "brief": "List all possible periods.",
        "code": "if (z[i]>=n-i) periods.push_back(i);",
        "topics": "Z-function"
      },
      {
        "name": "String Functions",
        "url": "https://cses.fi/problemset/task/2107/",
        "source": "CSES",
        "brief": "Compute Z and prefix function arrays.",
        "code": "if (i<r) z[i]=min(r-i,z[i-l]);",
        "topics": "Prefix function"
      },
      {
        "name": "Minimal Rotation",
        "url": "https://cses.fi/problemset/task/1110/",
        "source": "CSES",
        "brief": "Find the smallest cyclic rotation.",
        "code": "string doubled=s+s;",
        "topics": "Minimal rotation"
      },
      {
        "name": "Longest Palindrome",
        "url": "https://cses.fi/problemset/task/1111/",
        "source": "CSES",
        "brief": "Locate the longest palindromic substring.",
        "code": "while (i-k>=0 && i+k<n && s[i-k]==s[i+k]) ++k;",
        "topics": "Manacher"
      },
      {
        "name": "Word Combinations",
        "url": "https://cses.fi/problemset/task/1731/",
        "source": "CSES",
        "brief": "Count dictionary segmentations.",
        "code": "v=trie[v].next[c-'a'];",
        "topics": "Trie DP"
      },
      {
        "name": "Finding Patterns",
        "url": "https://cses.fi/problemset/task/2102/",
        "source": "CSES",
        "brief": "Check which patterns occur.",
        "code": "v=go[v][c-'a'];",
        "topics": "Aho–Corasick"
      },
      {
        "name": "Counting Patterns",
        "url": "https://cses.fi/problemset/task/2103/",
        "source": "CSES",
        "brief": "Count matches for many patterns.",
        "code": "cnt[link[v]]+=cnt[v];",
        "topics": "Failure links"
      },
      {
        "name": "Pattern Positions",
        "url": "https://cses.fi/problemset/task/2104/",
        "source": "CSES",
        "brief": "Find the first position of each pattern.",
        "code": "first[v]=min(first[v],i);",
        "topics": "Pattern positions"
      }
    ]
  },
  {
    "title": "Suffix structures",
    "topic": "Suffix arrays and automata",
    "items": [
      {
        "name": "Distinct Substrings",
        "url": "https://cses.fi/problemset/task/2105/",
        "source": "CSES",
        "brief": "Count distinct substrings.",
        "code": "long long total=1LL*n*(n+1)/2;",
        "topics": "LCP"
      },
      {
        "name": "Distinct Subsequences",
        "url": "https://cses.fi/problemset/task/1149/",
        "source": "CSES",
        "brief": "Count distinct subsequences.",
        "code": "long long next=(2*dp-last[c]+mod)%mod;",
        "topics": "Last occurrence DP"
      },
      {
        "name": "Repeating Substring",
        "url": "https://cses.fi/problemset/task/2106/",
        "source": "CSES",
        "brief": "Find the longest repeated substring.",
        "code": "int len=*max_element(lcp.begin(),lcp.end());",
        "topics": "Suffix array"
      },
      {
        "name": "Inverse Suffix Array",
        "url": "https://cses.fi/problemset/task/3225/",
        "source": "CSES",
        "brief": "Construct a string from a suffix ordering.",
        "code": "rank[sa[i]]=i;",
        "topics": "Lexicographic ranks"
      },
      {
        "name": "String Transform",
        "url": "https://cses.fi/problemset/task/1113/",
        "source": "CSES",
        "brief": "Reverse a string transform.",
        "code": "stable_sort(order.begin(),order.end(),byChar);",
        "topics": "Burrows–Wheeler transform"
      },
      {
        "name": "Substring Order I",
        "url": "https://cses.fi/problemset/task/2108/",
        "source": "CSES",
        "brief": "Select a distinct substring by lexicographic rank.",
        "code": "int fresh=n-sa[i]-lcp[i];",
        "topics": "Suffix ranking"
      },
      {
        "name": "Substring Order II",
        "url": "https://cses.fi/problemset/task/2109/",
        "source": "CSES",
        "brief": "Select a substring by rank including repeats.",
        "code": "long long copies=occ[v];",
        "topics": "Suffix automaton"
      },
      {
        "name": "Substring Distribution",
        "url": "https://cses.fi/problemset/task/2110/",
        "source": "CSES",
        "brief": "Count distinct substrings by length.",
        "code": "++diff[lcp[i]+1]; --diff[n-sa[i]+1];",
        "topics": "LCP differences"
      },
      {
        "name": "Required Substring",
        "url": "https://cses.fi/problemset/task/1112/",
        "source": "CSES",
        "brief": "Count strings containing a required pattern.",
        "code": "dp[i+1][next]+=dp[i][j];",
        "topics": "Automaton DP"
      },
      {
        "name": "Palindrome Queries",
        "url": "https://cses.fi/problemset/task/2420/",
        "source": "CSES",
        "brief": "Check palindromes after character updates.",
        "code": "bool same=forwardHash(l,r)==reverseHash(l,r);",
        "topics": "Rolling hash"
      }
    ]
  },
  {
    "title": "Computational geometry",
    "topic": "Orientation and line sweeps",
    "items": [
      {
        "name": "Point Location Test",
        "url": "https://cses.fi/problemset/task/2189/",
        "source": "CSES",
        "brief": "Determine which side of a line contains a point.",
        "code": "long long cross=ax*by-ay*bx;",
        "topics": "Cross product"
      },
      {
        "name": "Line Segment Intersection",
        "url": "https://cses.fi/problemset/task/2190/",
        "source": "CSES",
        "brief": "Test two segments for intersection.",
        "code": "bool opposite=(s1<0 && s2>0)||(s1>0 && s2<0);",
        "topics": "Orientation tests"
      },
      {
        "name": "Polygon Area",
        "url": "https://cses.fi/problemset/task/2191/",
        "source": "CSES",
        "brief": "Calculate twice a polygon’s area.",
        "code": "twice+=x[i]*y[j]-x[j]*y[i];",
        "topics": "Shoelace formula"
      },
      {
        "name": "Point in Polygon",
        "url": "https://cses.fi/problemset/task/2192/",
        "source": "CSES",
        "brief": "Classify query points relative to a polygon.",
        "code": "if ((ay>y)!=(by>y)) crossings++;",
        "topics": "Ray casting"
      },
      {
        "name": "Polygon Lattice Points",
        "url": "https://cses.fi/problemset/task/2193/",
        "source": "CSES",
        "brief": "Count boundary and interior lattice points.",
        "code": "boundary+=gcd(abs(dx),abs(dy));",
        "topics": "Pick’s theorem"
      },
      {
        "name": "Minimum Euclidean Distance",
        "url": "https://cses.fi/problemset/task/2194/",
        "source": "CSES",
        "brief": "Find the closest pair’s squared distance.",
        "code": "set<pair<long long,long long>> active;",
        "topics": "Sweep line"
      },
      {
        "name": "Convex Hull",
        "url": "https://cses.fi/problemset/task/2195/",
        "source": "CSES",
        "brief": "Construct the convex hull.",
        "code": "while (h.size()>1 && turn(h,p)<=0) h.pop_back();",
        "topics": "Monotone chain"
      },
      {
        "name": "Maximum Manhattan Distances",
        "url": "https://cses.fi/problemset/task/3410/",
        "source": "CSES",
        "brief": "Find maximum Manhattan distances.",
        "code": "long long transformed=x+y;",
        "topics": "Coordinate transforms"
      },
      {
        "name": "All Manhattan Distances",
        "url": "https://cses.fi/problemset/task/3411/",
        "source": "CSES",
        "brief": "Sum pairwise Manhattan distances.",
        "code": "total+=1LL*i*x-prefix;",
        "topics": "Sorted prefix sums"
      },
      {
        "name": "Intersection Points",
        "url": "https://cses.fi/problemset/task/1740/",
        "source": "CSES",
        "brief": "Count crossings between horizontal and vertical segments.",
        "code": "answer+=query(high)-query(low-1);",
        "topics": "Fenwick sweep"
      }
    ]
  },
  {
    "title": "Subset DP",
    "topic": "Bitsets and compressed states",
    "items": [
      {
        "name": "Elevator Rides",
        "url": "https://cses.fi/problemset/task/1653/",
        "source": "CSES",
        "brief": "Minimize rides under a weight limit.",
        "code": "vector<pair<int,int>> dp(1<<n);",
        "topics": "Subset masks"
      },
      {
        "name": "Counting Tilings",
        "url": "https://cses.fi/problemset/task/2181/",
        "source": "CSES",
        "brief": "Count domino tilings using a column frontier.",
        "code": "if (mask&(1<<row)) visit(row+1);",
        "topics": "Profile DP"
      },
      {
        "name": "Counting Numbers",
        "url": "https://cses.fi/problemset/task/2220/",
        "source": "CSES",
        "brief": "Count numbers without equal neighboring digits.",
        "code": "bool nextTight=tight && d==limit;",
        "topics": "Digit DP"
      },
      {
        "name": "Hamiltonian Flights",
        "url": "https://cses.fi/problemset/task/1690/",
        "source": "CSES",
        "brief": "Count directed routes visiting every city once.",
        "code": "int prev=mask^(1<<v);",
        "topics": "Hamiltonian DP"
      },
      {
        "name": "Meet in the Middle",
        "url": "https://cses.fi/problemset/task/1628/",
        "source": "CSES",
        "brief": "Count subsets reaching a target sum.",
        "code": "auto range=equal_range(right.begin(),right.end(),target-x);",
        "topics": "Meet in the middle"
      },
      {
        "name": "Hamming Distance",
        "url": "https://cses.fi/problemset/task/2136/",
        "source": "CSES",
        "brief": "Find minimum bit differences between strings.",
        "code": "int dist=bitset<32>(x^y).count();",
        "topics": "Population count"
      },
      {
        "name": "Corner Subgrid Check",
        "url": "https://cses.fi/problemset/task/3360/",
        "source": "CSES",
        "brief": "Detect a rectangle of marked corners.",
        "code": "if ((a&b).count()>=2) found=true;",
        "topics": "Bitset intersection"
      },
      {
        "name": "Corner Subgrid Count",
        "url": "https://cses.fi/problemset/task/2137/",
        "source": "CSES",
        "brief": "Count rectangles with marked corners.",
        "code": "long long common=(a&b).count();",
        "topics": "Bitset counting"
      },
      {
        "name": "Maximum Xor Subset",
        "url": "https://cses.fi/problemset/task/3191/",
        "source": "CSES",
        "brief": "Maximize the XOR of a subset.",
        "code": "if (x>>b&1) x^=basis[b];",
        "topics": "XOR basis"
      },
      {
        "name": "Number of Subset Xors",
        "url": "https://cses.fi/problemset/task/3211/",
        "source": "CSES",
        "brief": "Count achievable subset XOR values.",
        "code": "long long ways=1LL<<rank;",
        "topics": "Linear rank"
      }
    ]
  },
  {
    "title": "Advanced range queries",
    "topic": "Lazy propagation and persistence",
    "items": [
      {
        "name": "Pizzeria Queries",
        "url": "https://cses.fi/problemset/task/2206/",
        "source": "CSES",
        "brief": "Minimize pizza price plus delivery distance.",
        "code": "left[i]=price[i]-i;",
        "topics": "Transformed minima"
      },
      {
        "name": "Subarray Sum Queries",
        "url": "https://cses.fi/problemset/task/1190/",
        "source": "CSES",
        "brief": "Maintain the best subarray sum after changes.",
        "code": "best=max({a.best,b.best,a.suffix+b.prefix});",
        "topics": "Maximum subarray merge"
      },
      {
        "name": "Distinct Values Queries",
        "url": "https://cses.fi/problemset/task/1734/",
        "source": "CSES",
        "brief": "Count distinct elements in static intervals.",
        "code": "if (last[x]) add(last[x],-1);",
        "topics": "Offline Fenwick tree"
      },
      {
        "name": "Increasing Array Queries",
        "url": "https://cses.fi/problemset/task/2416/",
        "source": "CSES",
        "brief": "Compute increments needed to sort each queried range.",
        "code": "while (!st.empty() && a[st.top()]<=x) st.pop();",
        "topics": "Monotonic stack"
      },
      {
        "name": "Movie Festival Queries",
        "url": "https://cses.fi/problemset/task/1664/",
        "source": "CSES",
        "brief": "Maximize movies inside each time interval.",
        "code": "if (jump[k][t]<=end) t=jump[k][t];",
        "topics": "Binary lifting"
      },
      {
        "name": "Forest Queries II",
        "url": "https://cses.fi/problemset/task/1739/",
        "source": "CSES",
        "brief": "Support toggled trees in rectangle queries.",
        "code": "for(int i=x;i<=n;i+=i&-i) updateRow(i,y);",
        "topics": "2D Fenwick tree"
      },
      {
        "name": "Range Updates and Sums",
        "url": "https://cses.fi/problemset/task/1735/",
        "source": "CSES",
        "brief": "Combine interval assignments, additions and sums.",
        "code": "lazy[v].add+=x;",
        "topics": "Lazy composition"
      },
      {
        "name": "Polynomial Queries",
        "url": "https://cses.fi/problemset/task/1736/",
        "source": "CSES",
        "brief": "Apply arithmetic progressions to ranges.",
        "code": "long long series=len*(2*first+len-1)/2;",
        "topics": "Arithmetic updates"
      },
      {
        "name": "Range Queries and Copies",
        "url": "https://cses.fi/problemset/task/1737/",
        "source": "CSES",
        "brief": "Update and copy versioned arrays.",
        "code": "nodes.push_back(nodes[old]);",
        "topics": "Path copying"
      },
      {
        "name": "Missing Coin Sum Queries",
        "url": "https://cses.fi/problemset/task/2184/",
        "source": "CSES",
        "brief": "Find the smallest missing subset sum per range.",
        "code": "long long next=rangeSum(l,r,reach+1);",
        "topics": "Range order statistics"
      }
    ]
  },
  {
    "title": "Flows and tours",
    "topic": "Residual networks and Euler walks",
    "items": [
      {
        "name": "Mail Delivery",
        "url": "https://cses.fi/problemset/task/1691/",
        "source": "CSES",
        "brief": "Plan a closed tour using every street once.",
        "code": "vector<int> tour; reverse(tour.begin(),tour.end());",
        "topics": "Euler circuit"
      },
      {
        "name": "De Bruijn Sequence",
        "url": "https://cses.fi/problemset/task/1692/",
        "source": "CSES",
        "brief": "Construct a binary sequence covering every fixed-length word.",
        "code": "int v=((u<<1)|bit)&mask;",
        "topics": "De Bruijn graph"
      },
      {
        "name": "Teleporters Path",
        "url": "https://cses.fi/problemset/task/1693/",
        "source": "CSES",
        "brief": "Use each directed teleporter exactly once.",
        "code": "if (out[v]-in[v]==1) start=v;",
        "topics": "Euler path"
      },
      {
        "name": "Download Speed",
        "url": "https://cses.fi/problemset/task/1694/",
        "source": "CSES",
        "brief": "Maximize network download throughput.",
        "code": "capacity[u][v]-=flow; capacity[v][u]+=flow;",
        "topics": "Maximum flow"
      },
      {
        "name": "Police Chase",
        "url": "https://cses.fi/problemset/task/1695/",
        "source": "CSES",
        "brief": "Separate two cities with minimum road closures.",
        "code": "if (seen[u] && !seen[v]) cut.emplace_back(u,v);",
        "topics": "Minimum cut"
      },
      {
        "name": "School Dance",
        "url": "https://cses.fi/problemset/task/1696/",
        "source": "CSES",
        "brief": "Match students into allowed pairs.",
        "code": "match[v]=u;",
        "topics": "Bipartite matching"
      },
      {
        "name": "Distinct Routes",
        "url": "https://cses.fi/problemset/task/1711/",
        "source": "CSES",
        "brief": "Construct edge-disjoint routes.",
        "code": "if (edge.flow>0) path.push_back(edge.to);",
        "topics": "Flow decomposition"
      },
      {
        "name": "Parcel Delivery",
        "url": "https://cses.fi/problemset/task/2121/",
        "source": "CSES",
        "brief": "Deliver a fixed amount at minimum cost.",
        "code": "total+=1LL*amount*cost;",
        "topics": "Minimum-cost flow"
      },
      {
        "name": "Task Assignment",
        "url": "https://cses.fi/problemset/task/2129/",
        "source": "CSES",
        "brief": "Minimize the cost of a complete assignment.",
        "code": "vector<long long> potential(n);",
        "topics": "Assignment problem"
      },
      {
        "name": "Distinct Routes II",
        "url": "https://cses.fi/problemset/task/2130/",
        "source": "CSES",
        "brief": "Find disjoint routes with minimum total length.",
        "code": "edge.flow-=1;",
        "topics": "Minimum-cost paths"
      }
    ]
  },
  {
    "title": "Optimizing DP",
    "topic": "Matrix powers and convex hull trick",
    "items": [
      {
        "name": "Fibonacci Numbers",
        "url": "https://cses.fi/problemset/task/1722/",
        "source": "CSES",
        "brief": "Compute a distant Fibonacci term.",
        "code": "long long c=a*((2*b-a+mod)%mod)%mod;",
        "topics": "Fast doubling"
      },
      {
        "name": "Throwing Dice",
        "url": "https://cses.fi/problemset/task/1096/",
        "source": "CSES",
        "brief": "Count dice sequences for a huge target.",
        "code": "if (n&1) ans=multiply(ans,base);",
        "topics": "Matrix exponentiation"
      },
      {
        "name": "Graph Paths I",
        "url": "https://cses.fi/problemset/task/1723/",
        "source": "CSES",
        "brief": "Count walks with exactly k edges.",
        "code": "c[i][j]=(c[i][j]+a[i][k]*b[k][j])%mod;",
        "topics": "Adjacency powers"
      },
      {
        "name": "Graph Paths II",
        "url": "https://cses.fi/problemset/task/1724/",
        "source": "CSES",
        "brief": "Minimize the cost of a fixed-length walk.",
        "code": "c[i][j]=min(c[i][j],a[i][k]+b[k][j]);",
        "topics": "Min-plus product"
      },
      {
        "name": "Monster Game I",
        "url": "https://cses.fi/problemset/task/2084/",
        "source": "CSES",
        "brief": "Optimize monster battles with ordered parameters.",
        "code": "deque<Line> hull;",
        "topics": "Convex hull trick"
      },
      {
        "name": "Monster Game II",
        "url": "https://cses.fi/problemset/task/2085/",
        "source": "CSES",
        "brief": "Optimize monster battles without the ordering guarantee.",
        "code": "long long mid=l+(r-l)/2;",
        "topics": "Li Chao tree"
      },
      {
        "name": "Subarray Squares",
        "url": "https://cses.fi/problemset/task/2086/",
        "source": "CSES",
        "brief": "Partition an array to minimize squared group sums.",
        "code": "long long cost=(pref[r]-pref[l])*(pref[r]-pref[l]);",
        "topics": "Divide and conquer DP"
      },
      {
        "name": "Houses and Schools",
        "url": "https://cses.fi/problemset/task/2087/",
        "source": "CSES",
        "brief": "Place schools to minimize travel.",
        "code": "int median=(l+r)/2;",
        "topics": "Monge optimization"
      },
      {
        "name": "Knuth Division",
        "url": "https://cses.fi/problemset/task/2088/",
        "source": "CSES",
        "brief": "Minimize recursive division cost.",
        "code": "int lo=opt[l][r-1], hi=opt[l+1][r];",
        "topics": "Knuth optimization"
      },
      {
        "name": "New Roads Queries",
        "url": "https://cses.fi/problemset/task/2101/",
        "source": "CSES",
        "brief": "Find when pairs first become connected.",
        "code": "int time=created[lca(a,b)];",
        "topics": "Union tree"
      }
    ]
  },
  {
    "title": "Olympiad training camp",
    "topic": "Singapore NOI and JOI camp",
    "items": [
      {
        "name": "Knapsack",
        "url": "https://oj.uz/problem/view/NOI18_knapsack",
        "source": "Singapore NOI",
        "brief": "Maximize shopping value with limited copies per item.",
        "code": "for(int j=S;j>=w;--j) dp[j]=max(dp[j],dp[j-w]+value);",
        "topics": "Bounded knapsack"
      },
      {
        "name": "Cut and Paste",
        "url": "https://cses.fi/problemset/task/2072/",
        "source": "CSES",
        "brief": "Relocate substrings under repeated cut and paste operations.",
        "code": "auto [a,b]=split(root,k);",
        "topics": "Implicit treap"
      },
      {
        "name": "Substring Reversals",
        "url": "https://cses.fi/problemset/task/2073/",
        "source": "CSES",
        "brief": "Apply repeated reversals to substrings.",
        "code": "swap(node.left,node.right); node.rev^=1;",
        "topics": "Lazy reversal"
      },
      {
        "name": "Reversals and Sums",
        "url": "https://cses.fi/problemset/task/2074/",
        "source": "CSES",
        "brief": "Combine range reversals and range sums.",
        "code": "node.sum=sum(node.left)+node.value+sum(node.right);",
        "topics": "Treap aggregates"
      },
      {
        "name": "Dynamic Connectivity",
        "url": "https://cses.fi/problemset/task/2133/",
        "source": "CSES",
        "brief": "Track components during edge insertions and deletions.",
        "code": "auto mark=history.size();",
        "topics": "Rollback DSU"
      },
      {
        "name": "Apples and Bananas",
        "url": "https://cses.fi/problemset/task/2111/",
        "source": "CSES",
        "brief": "Count pairs by their combined fruit count.",
        "code": "using Complex=complex<double>;",
        "topics": "Convolution"
      },
      {
        "name": "One Bit Positions",
        "url": "https://cses.fi/problemset/task/2112/",
        "source": "CSES",
        "brief": "Count pairs of set bits by distance.",
        "code": "reverse(b.begin(),b.end());",
        "topics": "Autocorrelation"
      },
      {
        "name": "Signal Processing",
        "url": "https://cses.fi/problemset/task/2113/",
        "source": "CSES",
        "brief": "Compute the correlation between two signals.",
        "code": "a[i]*=b[i];",
        "topics": "Cross-correlation"
      },
      {
        "name": "Tents",
        "url": "https://oj.uz/problem/view/JOI18_tents",
        "source": "JOI Camp",
        "brief": "Count nonempty arrangements of tents with entrances facing one another when sharing a row or column.",
        "code": "vector<vector<long long>> ways(h+1,vector<long long>(w+1));",
        "topics": "Combinatorial DP"
      },
      {
        "name": "Candies",
        "url": "https://oj.uz/problem/view/JOI18_candies",
        "source": "JOI Camp",
        "brief": "Maximize deliciousness for each number of nonadjacent candies.",
        "code": "priority_queue<pair<long long,int>> choices;",
        "topics": "Nonadjacent selection"
      }
    ]
  },
  {
    "title": "The IOI summit",
    "topic": "Medians and optimization",
    "items": [
      {
        "name": "Optimal Point on a Line",
        "url": "https://codeforces.com/problemset/problem/710/B",
        "source": "Codeforces",
        "brief": "Choose a point on a line minimizing total distance to all given positions.",
        "code": "sort(x.begin(),x.end()); int center=x[(n-1)/2];",
        "topics": "Median and sorting"
      },
      {
        "name": "Reach Median",
        "url": "https://codeforces.com/problemset/problem/1037/B",
        "source": "Codeforces",
        "brief": "Minimize unit adjustments needed to make a given value the median.",
        "code": "long long distance=abs(1LL*a[i]-target);",
        "topics": "Greedy adjustments"
      },
      {
        "name": "Arranging The Sheep",
        "url": "https://codeforces.com/problemset/problem/1520/E",
        "source": "Codeforces",
        "brief": "Minimize moves to bring scattered sheep into consecutive cells.",
        "code": "positions.push_back(i-int(positions.size()));",
        "topics": "Shifted positions and median"
      },
      {
        "name": "Eastern Exhibition",
        "url": "https://codeforces.com/problemset/problem/1486/B",
        "source": "Codeforces",
        "brief": "Count grid locations minimizing total walking distance to all houses.",
        "code": "long long width=1LL*x[n/2]-x[(n-1)/2]+1;",
        "topics": "Median intervals"
      },
      {
        "name": "Median on Segments (Permutations Edition)",
        "url": "https://codeforces.com/problemset/problem/1005/E1",
        "source": "Codeforces",
        "brief": "Count intervals of a permutation whose lower median equals the target.",
        "code": "balance+=(x>m)-(x<m);",
        "topics": "Prefix balance"
      },
      {
        "name": "Median on Segments (General Case Edition)",
        "url": "https://codeforces.com/problemset/problem/1005/E2",
        "source": "Codeforces",
        "brief": "Count intervals with a specified lower median when values can repeat.",
        "code": "balance+=x>=threshold ? 1 : -1;",
        "topics": "Threshold counting and Fenwick tree"
      },
      {
        "name": "Sliding Window Median",
        "url": "https://cses.fi/problemset/task/1076/",
        "source": "CSES",
        "brief": "Report each window’s lower median.",
        "code": "auto median=*low.rbegin();",
        "topics": "Balanced multisets"
      },
      {
        "name": "Sliding Window Cost",
        "url": "https://cses.fi/problemset/task/1077/",
        "source": "CSES",
        "brief": "Minimize absolute adjustment cost for each window.",
        "code": "long long left=1LL*median*int(low.size())-sumLow;",
        "topics": "Median and prefix costs"
      },
      {
        "name": "Best Place",
        "url": "https://oj.uz/problem/view/NOI17_bestplace",
        "source": "Singapore NOI",
        "brief": "Choose a meeting location minimizing total Manhattan distance.",
        "code": "nth_element(x.begin(),x.begin()+n/2,x.end());",
        "topics": "Coordinate medians"
      },
      {
        "name": "Rice Hub",
        "url": "https://oj.uz/problem/view/IOI11_ricehub",
        "source": "IOI 2011",
        "brief": "Maximize the number of rice fields served by a single hub on a line within a transport budget.",
        "code": "int besthub(int R, int L, int X[], long long B);",
        "topics": "Sliding window, median and prefix sums"
      }
    ]
  }
];
