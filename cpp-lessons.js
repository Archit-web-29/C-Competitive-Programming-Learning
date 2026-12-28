// Lesson IDs use phase.number. Each phase lists its new lessons first, then any review.
const cppPaths = [
  ["1.1", "1.2", "1.3", "1.4"],
  ["2.1", "2.2"],
  ["3.1", "3.2"],
  ["4.1", "4.2"],
  ["5.1", "5.2"],
  ["6.1", "6.2"],
  ["7.1", "7.2"],
  ["8.1", "8.2"],
  ["9.1", "9.2"],
  ["10.1", "10.2"],
  ["11.1", "6.1"],
  ["12.1", "2.1"],
  ["13.1", "6.1"],
  ["14.1", "4.1"],
  ["15.1", "14.1"],
  ["16.1", "3.2"],
  ["17.1", "4.1"],
  ["18.1", "1.2"],
  ["19.1", "11.1"],
  ["20.1", "6.2"],
  ["21.1", "13.1"],
  ["22.1", "1.2"],
  ["23.1", "10.2"],
  ["24.1", "13.1"],
  ["25.1", "4.1"],
  ["26.1", "25.1"],
  ["27.1", "12.1"],
  ["28.1", "9.1"],
  ["29.1", "13.1"],
  ["30.1", "20.1"],
  ["31.1", "29.1"],
  ["32.1", "14.1"],
  ["33.1", "25.1"],
  ["34.1", "11.1"],
  ["35.1", "33.1"],
  ["36.1", "35.1"],
  ["37.1", "23.1"],
  ["38.1", "12.1"],
  ["39.1", "22.1"],
  ["40.1", "10.2"],
  ["41.1", "18.1"],
  ["42.1", "3.1"],
  ["43.1", "11.1"],
  ["44.1", "10.2"],
  ["45.1", "23.1"],
  ["46.1", "27.1"],
  ["47.1", "32.1"],
  ["48.1", "44.1"],
  ["49.1", "28.1"],
  ["50.1", "12.1"],
];
const cppLessons = {
  1.1: {
    title: "Read and print",
    goal: "Read two whole numbers and print a single answer.",
    answer: "12",
    other: "57",
    why: "With integers, + adds the values. Chaining << a << b would print them side by side.",
    lines: [
      [
        "int a, b;",
        "int means whole number. Declare two named places to store numbers. The semicolon ends this statement.",
      ],
      [
        "cin >> a >> b;",
        "Read from standard input, left to right. Spaces and newlines separate numbers. Now a holds 5 and b holds 7.",
      ],
      [
        "cout << a + b;",
        "Evaluate the sum first. The arrows point toward cout, which prints the result.",
      ],
    ],
    input: "5 7",
    headers: ["iostream"],
  },
  1.2: {
    title: "Divide with integers",
    goal: "Split a quantity into full groups and leftovers.",
    answer: "2 1",
    other: "2.5 1",
    why: "Both operands are integers, so / drops the fractional part.",
    lines: [
      ["int n = 5;", "The equals sign here gives n its starting value."],
      [
        "cout << n / 2 << ' ' << n % 2;",
        "/ counts complete pairs. % gives the remainder. The character in single quotes prints one space.",
      ],
    ],
    headers: ["iostream"],
  },
  1.3: {
    title: "Make a decision",
    goal: "Test two requirements before printing a verdict.",
    answer: "NO",
    other: "YES",
    why: "An even number can still fail the second condition. Both tests must pass.",
    lines: [
      ["int x = 2;", "Try changing x to 4 on paper. Which check changes?"],
      [
        "if (x % 2 == 0 && x > 2) {",
        "== compares values. && means both tests must be true. Braces group instructions.",
      ],
      [
        '    cout << "YES";',
        "Double quotes make text. This branch runs only when the whole condition holds.",
      ],
      [
        '} else cout << "NO";',
        "else handles every other case. A single statement may omit braces.",
      ],
    ],
    headers: ["iostream"],
  },
  1.4: {
    title: "Repeat test cases",
    goal: "Many judges give the number of cases first. Read a fresh value each time.",
    answer: "4 9",
    other: "3 8",
    why: "++ adds one before the next statement. A trailing space separates answers.",
    lines: [
      ["int t; cin >> t;", "The first number is 2, so there are two cases."],
      [
        "while (t > 0) {",
        "Check before each pass. Skip the body entirely if t starts at zero.",
      ],
      [
        "    long long x; cin >> x;",
        "Read the next value into a wider integer. Use long long for large totals.",
      ],
      ["    ++x; cout << x << ' ';", "Increase x by one and print it."],
      [
        "    --t;",
        "Subtract one from the remaining case count. Without this step the loop never ends.",
      ],
      ["}", "Return to the condition. After two passes t is zero."],
    ],
    input: "2 3 8",
    headers: ["iostream"],
  },
  2.1: {
    title: "Counted loops",
    goal: "Accumulate a total over a known range.",
    answer: "6",
    other: "10",
    why: "The strict < comparison stops before 4. Using <= would include it.",
    lines: [
      [
        "int sum = 0;",
        "Initialize once outside the loop so previous additions survive.",
      ],
      [
        "for (int i = 1; i < 4; ++i) {",
        "Start at 1, check the bound, run the body, then increase i by one.",
      ],
      ["    sum += i;", "Short for sum = sum + i. Add 1, then 2, then 3."],
      ["}", "The loop variable goes out of scope here."],
      ["cout << sum;", "The total is still available outside the loop."],
    ],
    headers: ["iostream"],
  },
  2.2: {
    title: "Peel off digits",
    goal: "Process an integer from right to left.",
    answer: "7",
    other: "52",
    why: "% extracts one digit. /= removes that digit from the original number.",
    lines: [
      [
        "int n = 52, sum = 0;",
        "Keep the changing number separate from the running total.",
      ],
      ["while (n > 0) {", "Continue until there are no nonzero digits left."],
      [
        "    sum += n % 10;",
        "The last digit is 2 on the first pass and 5 on the second.",
      ],
      ["    n /= 10;", "Integer division updates n to 5 and then 0."],
      ["}", "For an initial zero the body is skipped."],
      ["cout << sum;", "Print once after processing the digits."],
    ],
    headers: ["iostream"],
  },
  3.1: {
    title: "Index a string",
    goal: "Pick a character by its position.",
    answer: "o",
    other: "c",
    why: "The first character has index 0, so index 1 is the second.",
    lines: [
      [
        'string s = "code";',
        "A string stores a sequence of characters. s.size() is 4.",
      ],
      [
        "cout << s[1];",
        "Square brackets select a character. Use s.back() for the last character of a nonempty string.",
      ],
    ],
    headers: ["iostream", "string"],
  },
  3.2: {
    title: "Track a streak",
    goal: "Visit each character and reset a counter on a mismatch.",
    answer: "1",
    other: "3",
    why: "The reset discards the earlier run. To keep the longest run, track a separate maximum.",
    lines: [
      ["int run = 0;", "Start with no matching suffix."],
      [
        'for (char c : string("aaba")) {',
        "A range loop copies each character into c in order.",
      ],
      [
        "    if (c == 'a') ++run;",
        "Single quotes denote one character. The first two matches grow the run.",
      ],
      ["    else run = 0;", "The b breaks the streak."],
      ["}", "The final a starts another run."],
      ["cout << run;", "Read the length of the current suffix."],
    ],
    headers: ["iostream", "string"],
  },
  4.1: {
    title: "Frequency tables",
    goal: "Use a value as an index into a counter array.",
    answer: "2",
    other: "3",
    why: "Only two entries in the input have value 3.",
    lines: [
      [
        "vector<int> freq(5, 0);",
        "Allocate five integer counters initialized to zero. Valid indices are 0 through 4.",
      ],
      [
        "for (int x : {3, 1, 3}) ++freq[x];",
        "Increment just the slot corresponding to x each time.",
      ],
      ["cout << freq[3];", "Read the counter for value 3."],
    ],
    headers: ["iostream", "vector"],
  },
  4.2: {
    title: "Letter indices",
    goal: "Turn lowercase English letters into small indices.",
    answer: "1",
    other: "2",
    why: "Subtracting the code of a maps a to zero on contest systems.",
    lines: [
      ['string s = "ba";', "The first character is b."],
      [
        "int index = s[0] - 'a';",
        "Subtract character codes. Consecutive lowercase letters have consecutive codes in ASCII.",
      ],
      [
        "cout << index;",
        "Use this index with a 26-slot vector after checking the character is lowercase.",
      ],
    ],
    headers: ["iostream", "string"],
  },
  5.1: {
    title: "Update in place",
    goal: "Change the elements of a sequence as you visit them.",
    answer: "6",
    other: "3",
    why: "The & makes x refer to the actual element. Without it you would edit a copy.",
    lines: [
      ["vector<int> a{3, 4};", "Braces list the initial values."],
      [
        "for (int& x : a) x *= 2;",
        "Bind x to each slot and multiply that slot by two.",
      ],
      [
        "cout << a.front();",
        "front() accesses the first element. Only call it when the vector is nonempty.",
      ],
    ],
    headers: ["iostream", "vector"],
  },
  5.2: {
    title: "Swap neighbours",
    goal: "Move two adjacent items in one step.",
    answer: "bac",
    other: "abc",
    why: "swap exchanges the two original characters directly.",
    lines: [
      [
        'string s = "abc";',
        "The string is mutable because it is not declared const.",
      ],
      [
        "swap(s[0], s[1]);",
        "Pass two valid positions. At position i check i + 1 < s.size() first.",
      ],
      ["cout << s;", "All other positions stay unchanged."],
    ],
    headers: ["iostream", "string", "utility"],
  },
  6.1: {
    title: "Sort a range",
    goal: "Arrange a vector from smallest to largest.",
    answer: "4",
    other: "9",
    why: "end() is one position past the final element, so the whole vector is sorted.",
    lines: [
      ["vector<int> a{9, 4, 1};", "Start with three unsorted integers."],
      [
        "sort(a.begin(), a.end());",
        "Pass iterators marking the start and exclusive end. sort changes a in place.",
      ],
      ["cout << a[1];", "Read the middle element after sorting."],
    ],
    headers: ["iostream", "vector", "algorithm"],
  },
  6.2: {
    title: "Compare neighbours",
    goal: "Scan adjacent gaps without crossing the left edge.",
    answer: "3",
    other: "5",
    why: "The two gaps are 3 and 5. min keeps the smaller.",
    lines: [
      ["vector<int> a{2, 5, 10};", "Start with sorted values."],
      [
        "int best = a.back() - a.front();",
        "An initial upper bound works for this nonempty range.",
      ],
      [
        "for (size_t i = 1; i < a.size(); ++i)",
        "size_t matches the unsigned size. Start at 1 so i - 1 is valid.",
      ],
      [
        "    best = min(best, a[i] - a[i-1]);",
        "With no braces only this statement repeats.",
      ],
      ["cout << best;", "A real gap requires at least two items."],
    ],
    headers: ["iostream", "vector", "algorithm"],
  },
  7.1: {
    title: "Bound a transfer",
    goal: "Move as much as fits without losing track of either container.",
    answer: "6 5",
    other: "0 11",
    why: "The destination has only one free slot.",
    lines: [
      [
        "int a = 7, b = 4, cap = 5;",
        "Store the current amounts and the second capacity.",
      ],
      [
        "int moveBy = min(a, cap - b);",
        "Compute the amount before modifying either value.",
      ],
      [
        "a -= moveBy; b += moveBy;",
        "Subtract and add the same quantity to preserve the total.",
      ],
      ["cout << a << ' ' << b;", "The two values still sum to 11."],
    ],
    headers: ["iostream", "algorithm"],
  },
  7.2: {
    title: "Repeat a pattern",
    goal: "Build a repeated row with a string constructor.",
    answer: "xxxyyy",
    other: "xyxyxy",
    why: "The constructor repeats one character per pass.",
    lines: [
      ["string row;", "A default string starts empty."],
      [
        'for (char c : string("xy")) row += string(3, c);',
        "Construct three copies of c and append them as a block.",
      ],
      ["cout << row;", "The loop processes x before y."],
    ],
    headers: ["iostream", "string"],
  },
  8.1: {
    title: "Count active intervals",
    goal: "Record starts and stops before scanning time.",
    answer: "1",
    other: "0",
    why: "An interval ending at 3 excludes time 3 but includes time 2.",
    lines: [
      ["vector<int> delta(4);", "Integer slots start at zero."],
      [
        "++delta[1]; --delta[3];",
        "Mark a start at 1 and an exclusive end at 3.",
      ],
      ["int active = 0;", "Before time zero nothing is active."],
      [
        "for (int t = 0; t <= 2; ++t) active += delta[t];",
        "Include all changes through time 2.",
      ],
      ["cout << active;", "The stop has yet to be applied."],
    ],
    headers: ["iostream", "vector"],
  },
  8.2: {
    title: "Remap positions",
    goal: "Compute a new arrangement using an untouched source.",
    answer: "cab",
    other: "bca",
    why: "Each index names the source to read from, starting with index 2.",
    lines: [
      [
        'string old = "abc", nextRow;',
        "Keep the previous arrangement intact during the pass.",
      ],
      [
        "for (int i : {2, 0, 1}) nextRow.push_back(old[i]);",
        "Append each selected character to the new string.",
      ],
      ["cout << nextRow;", "Each index was used exactly once."],
    ],
    headers: ["iostream", "string"],
  },
  9.1: {
    title: "Enumerate pairs",
    goal: "Visit every pair of distinct positions once.",
    answer: "3",
    other: "6",
    why: "Starting j after i excludes reversed duplicates.",
    lines: [
      ["int countPairs = 0;", "Use a wider counter for large inputs."],
      ["for (int i = 0; i < 3; ++i)", "Choose the first position."],
      [
        "    for (int j = i + 1; j < 3; ++j) ++countPairs;",
        "Generate (0,1), (0,2) and (1,2).",
      ],
      ["cout << countPairs;", "The final outer pass has no partner."],
    ],
    headers: ["iostream"],
  },
  9.2: {
    title: "Use a stack",
    goal: "Undo the most recent unfinished action.",
    answer: "4",
    other: "8",
    why: "pop removes the last value pushed. It returns no value.",
    lines: [
      [
        "stack<int> s;",
        "The type between angle brackets specifies what the stack holds.",
      ],
      ["s.push(4); s.push(8);", "8 now sits on top of 4."],
      [
        "s.pop();",
        "Remove one item. Check !s.empty() before popping uncertain input.",
      ],
      ["cout << s.top();", "Inspect the remaining top without removing it."],
    ],
    headers: ["iostream", "stack"],
  },
  10.1: {
    title: "Step by parity",
    goal: "Construct just the odd numbers in a range.",
    answer: "135",
    other: "12345",
    why: "The update jumps by two, preserving odd parity.",
    lines: [
      [
        "for (int i = 1; i <= 5; i += 2)",
        "Start odd and include the upper bound if reached.",
      ],
      ["    cout << i;", "Consecutive prints have no automatic separator."],
    ],
    headers: ["iostream"],
  },
  10.2: {
    title: "Modular products",
    goal: "Widen a multiplication before taking its remainder.",
    answer: "2",
    other: "1",
    why: "16 leaves 2 after removing two multiples of 7.",
    lines: [
      ["int a = 4, mod = 7;", "Use a small modulus to trace by hand."],
      [
        "long long r = 1LL * a * a % mod;",
        "1LL makes the first product long long. Assigning after int overflow would be too late.",
      ],
      ["cout << r;", "For nonnegative input the result is below mod."],
    ],
    headers: ["iostream"],
  },
  11.1: {
    title: "Sort pairs",
    goal: "Represent two related values and sort by the first, then the second.",
    answer: "3",
    other: "8",
    why: "Equal first fields are ordered by the smaller second field.",
    lines: [
      [
        "vector<pair<int,int>> v{{1,8},{1,3}};",
        "Each inner pair holds two integers.",
      ],
      [
        "sort(v.begin(), v.end());",
        "Default pair comparison breaks ties using .second.",
      ],
      [
        "auto [endTime, cost] = v.front();",
        "C++17 structured bindings give each copied field a name.",
      ],
      ["cout << cost;", "The original pair remains in the vector."],
    ],
    headers: ["iostream", "vector", "algorithm", "utility"],
  },
  12.1: {
    title: "Prefix differences",
    goal: "Sum a half-open range with two lookups.",
    answer: "9",
    other: "11",
    why: "Subtracting p[1] removes the leading 2.",
    lines: [
      ["vector<int> a{2,4,5};", "We want indices 1 and 2."],
      [
        "vector<long long> p(a.size()+1);",
        "Leave a zero slot for the empty prefix.",
      ],
      [
        "for (size_t i=0; i<a.size(); ++i) p[i+1] = p[i]+a[i];",
        "p[k] includes exactly the first k elements.",
      ],
      [
        "cout << p[3]-p[1];",
        "For [left,right) subtract p[left] from p[right].",
      ],
    ],
    headers: ["iostream", "vector"],
  },
  13.1: {
    title: "Find a boundary",
    goal: "Get the first position whose value is at least a target.",
    answer: "1",
    other: "3",
    why: "lower_bound stops at the first equal value. upper_bound would skip all equals.",
    lines: [
      [
        "vector<int> a{1,4,4,7};",
        "Binary search needs the range ordered by the same comparison.",
      ],
      [
        "auto it = lower_bound(a.begin(), a.end(), 4);",
        "auto infers the iterator type. If no value qualifies the result is a.end().",
      ],
      [
        "cout << it - a.begin();",
        "Subtract vector iterators to get a zero-based position. Check for end before dereferencing.",
      ],
    ],
    headers: ["iostream", "vector", "algorithm"],
  },
  14.1: {
    title: "Build a DP table",
    goal: "Count ways to advance by one or two steps.",
    answer: "3",
    other: "2",
    why: "The last step comes from either position 1 or 2. Add both counts.",
    lines: [
      ["vector<long long> dp(4);", "Reserve indices 0 to 3."],
      [
        "dp[0] = dp[1] = 1;",
        "Chained assignment sets both starting counts to one.",
      ],
      [
        "for (int i=2; i<=3; ++i) dp[i]=dp[i-1]+dp[i-2];",
        "Fill smaller states before reading them.",
      ],
      [
        "cout << dp[3];",
        "For larger inputs check whether counts need a modulus.",
      ],
    ],
    headers: ["iostream", "vector"],
  },
  15.1: {
    title: "Count each item once",
    goal: "Traverse a capacity table backwards to avoid reusing an item.",
    answer: "5",
    other: "10",
    why: "When capacity 4 reads capacity 2, that cell still has its old value.",
    lines: [
      [
        "vector<int> best(5);",
        "Each slot stores the best value for at most that capacity.",
      ],
      [
        "for (int c=4; c>=2; --c)",
        "A signed counter can decrease safely through zero for other bounds.",
      ],
      [
        "    best[c]=max(best[c], best[c-2]+5);",
        "Skip the item or spend two units to gain five.",
      ],
      ["cout << best[4];", "An ascending pass would allow duplicate use."],
    ],
    headers: ["iostream", "vector", "algorithm"],
  },
  16.1: {
    title: "Change letter case",
    goal: "Convert text one character at a time.",
    answer: "ab",
    other: "Ab",
    why: "The reference updates the string itself.",
    lines: [
      ['string s = "Ab";', "Double quotes create a string literal."],
      ["for (char& c : s)", "Bind a writable reference to each character."],
      [
        "    c = char(tolower(static_cast<unsigned char>(c)));",
        "Pass a valid byte value to tolower, then convert its int result back to char.",
      ],
      ["cout << s;", "Lowercase letters stay lowercase."],
    ],
    headers: ["iostream", "string", "cctype"],
  },
  17.1: {
    title: "Count named keys",
    goal: "Index counters by a string instead of a small integer.",
    answer: "2",
    other: "1",
    why: "Each increment changes the same mapped value.",
    lines: [
      ["map<string,int> hits;", "Keys are strings and values are integers."],
      [
        '++hits["red"]; ++hits["red"];',
        "[] inserts a missing counter initialized to zero.",
      ],
      [
        'cout << hits.at("red");',
        "at reads an existing key and throws if it is missing.",
      ],
    ],
    headers: ["iostream", "string", "map"],
  },
  18.1: {
    title: "Round up safely",
    goal: "Compute groups needed for a nonnegative total and a positive group size.",
    answer: "3",
    other: "2",
    why: "An incomplete group still needs a slot.",
    lines: [
      ["long long n=9, k=4;", "k must be positive."],
      [
        "cout << n/k + (n%k != 0);",
        "The comparison contributes 1 when a remainder exists. This avoids adding k to a large n.",
      ],
    ],
    headers: ["iostream"],
  },
  19.1: {
    title: "Order by finish time",
    goal: "Tell sort which field matters for a greedy scan.",
    answer: "4",
    other: "1",
    why: "The pair starting at 4 ends earlier.",
    lines: [
      [
        "vector<pair<int,int>> a{{1,9},{4,5}};",
        "Store start and end times together.",
      ],
      [
        "sort(a.begin(), a.end(), [](auto x, auto y){",
        "[] introduces an inline function. auto deduces the pair type.",
      ],
      [
        "    return x.second < y.second;",
        "Return true only when x must precede y. Never use <= here.",
      ],
      ["});", "Close both the function body and the sort call."],
      ["cout << a.front().first;", "Read the start time of the first event."],
    ],
    headers: ["iostream", "vector", "algorithm", "utility"],
  },
  20.1: {
    title: "Move two endpoints",
    goal: "Shrink a sorted search range by changing one index.",
    answer: "7",
    other: "5",
    why: "The smallest value was discarded, so the left index now selects 3.",
    lines: [
      [
        "vector<int> a{1,3,4};",
        "The sorted order determines which side can improve a sum.",
      ],
      ["int l=0, r=2;", "Both endpoints are included."],
      [
        "if (l<r && a[l]+a[r]<7) ++l;",
        "When even the largest partner is too small, move the left endpoint once.",
      ],
      [
        "cout << a[l]+a[r];",
        "In a full scan check l < r again before using the pair.",
      ],
    ],
    headers: ["iostream", "vector"],
  },
  21.1: {
    title: "Capture a limit",
    goal: "Package a feasibility check as a callable function.",
    answer: "1",
    other: "0",
    why: "The lambda captured 6 when it was created.",
    lines: [
      ["int need=6;", "This target belongs to the surrounding function."],
      [
        "auto ok = [need](int x){ return 2*x >= need; };",
        "Capture need by value. The comparison yields a bool.",
      ],
      ["need=8;", "Changing the outer variable leaves the copy intact."],
      [
        "cout << ok(3);",
        "Call with x equal to 3. By default true prints as 1.",
      ],
    ],
    headers: ["iostream"],
  },
  22.1: {
    title: "Remove a prime factor",
    goal: "Count repeated divisions by a known factor.",
    answer: "3",
    other: "4",
    why: "24 goes to 12, then 6, then 3. The last value is odd.",
    lines: [
      [
        "int n=24, power=0;",
        "Start with a positive n. Zero would keep dividing forever.",
      ],
      ["while (n%2 == 0) {", "Test exact divisibility before dividing."],
      ["    n/=2; ++power;", "Remove one copy of 2 and count it."],
      ["}", "Stop at the first odd value."],
      ["cout << power;", "The counter is the exponent of 2."],
    ],
    headers: ["iostream"],
  },
  23.1: {
    title: "Toggle a bit",
    goal: "Flip a single membership flag in an unsigned mask.",
    answer: "1",
    other: "7",
    why: "XOR clears bit 2. The shifted value is binary 100 (four).",
    lines: [
      ["unsigned mask = 5;", "Binary 101 represents positions 2 and 0."],
      [
        "mask ^= (1u << 2);",
        "Shift unsigned 1 left by two places to make 100, then XOR. Stay below the type width.",
      ],
      ["cout << mask;", "The low bit is untouched."],
    ],
    headers: ["iostream"],
  },
  24.1: {
    title: "Replace or extend",
    goal: "Maintain an ordered vector of possible sequence tails.",
    answer: "2",
    other: "3",
    why: "3 replaces the 5 because it gives a smaller tail for the same length.",
    lines: [
      [
        "vector<int> tails{1,5};",
        "Each entry is the smallest known ending for that length.",
      ],
      [
        "auto it=lower_bound(tails.begin(),tails.end(),3);",
        "Find the first tail at least 3.",
      ],
      [
        "if (it==tails.end()) tails.push_back(3);",
        "Append only if all entries are smaller.",
      ],
      [
        "else *it=3;",
        "The star gives writable access to the element at the iterator.",
      ],
      ["cout << tails.size();", "Replacing a tail preserves the length."],
    ],
    headers: ["iostream", "vector", "algorithm"],
  },
  25.1: {
    title: "Queue neighbours",
    goal: "Read an adjacency list and schedule vertices in order.",
    answer: "2",
    other: "1",
    why: "A queue serves the earliest arrival first.",
    lines: [
      ["vector<vector<int>> g(3);", "Each vertex owns a vector of neighbours."],
      ["g[0]={2,1};", "These are outgoing edges from vertex 0."],
      ["queue<int> q;", "Create a first-in, first-out container."],
      [
        "for (int v : g[0]) q.push(v);",
        "Append each neighbour. In BFS mark vertices visited when enqueuing.",
      ],
      [
        "cout << q.front();",
        "Inspect the first entry before calling pop on a nonempty queue.",
      ],
    ],
    headers: ["iostream", "vector", "queue"],
  },
  26.1: {
    title: "Skip the parent",
    goal: "Exclude the edge back to a parent in a tree.",
    answer: "2",
    other: "3",
    why: "continue skips the increment for neighbour 0.",
    lines: [
      [
        "vector<int> neighbours{0,2,3};",
        "This vertex has one parent and two children.",
      ],
      [
        "int parent=0, children=0;",
        "Keep the parent identifier alongside the vertex.",
      ],
      ["for (int v : neighbours) {", "Visit each incident edge."],
      [
        "    if (v==parent) continue;",
        "Jump to the next iteration. General graphs also require a visited check.",
      ],
      ["    ++children;", "Count only remaining neighbours."],
      ["}", "End the scan."],
      ["cout << children;", "A leaf would report zero."],
    ],
    headers: ["iostream", "vector"],
  },
  27.1: {
    title: "Index a segment tree",
    goal: "Combine children in a one-based flat tree.",
    answer: "9",
    other: "7",
    why: "Children of node 2 occupy indices 4 and 5.",
    lines: [
      [
        "vector<long long> tree(8);",
        "For four leaves, slots 4 through 7 store the input.",
      ],
      ["tree[4]=2; tree[5]=7;", "Place adjacent leaves."],
      ["int i=2;", "Choose their parent."],
      [
        "tree[i]=tree[2*i]+tree[2*i+1];",
        "Combine the left and right child into a range sum.",
      ],
      [
        "cout << tree[i];",
        "Changing a leaf also requires updating its ancestors.",
      ],
    ],
    headers: ["iostream", "vector"],
  },
  28.1: {
    title: "Undo a choice",
    goal: "Explore a branch and restore the path for its sibling.",
    answer: "abac",
    other: "ababc",
    why: "The first branch removes b before the second adds c.",
    lines: [
      ['string path="a";', "Keep the shared prefix."],
      ['for (char c : string("bc")) {', "Try one next letter per iteration."],
      ["    path.push_back(c);", "Extend the path."],
      [
        "    cout << path;",
        "A recursive call could explore longer paths here.",
      ],
      ["    path.pop_back();", "Undo exactly one choice on the nonempty path."],
      ["}", "The shared prefix is restored."],
    ],
    headers: ["iostream", "string"],
  },
  29.1: {
    title: "Erase one duplicate",
    goal: "Remove one occurrence from an ordered collection.",
    answer: "1",
    other: "0",
    why: "Passing a key to erase removes all copies. An iterator identifies one.",
    lines: [
      ["multiset<int> s{2,2,5};", "A multiset keeps equivalent keys together."],
      ["auto it=s.find(2);", "Find one matching element or the end sentinel."],
      [
        "if (it!=s.end()) s.erase(it);",
        "Check the iterator before erasing it. It becomes invalid afterward.",
      ],
      ["cout << s.count(2);", "Count the copies left."],
    ],
    headers: ["iostream", "set"],
  },
  30.1: {
    title: "Slide a fixed window",
    goal: "Update a sum without rebuilding it.",
    answer: "7",
    other: "9",
    why: "The old 2 leaves when 4 enters.",
    lines: [
      ["vector<int> a{2,3,4};", "Use a window of width two."],
      ["long long sum=a[0]+a[1];", "Start with the first two values."],
      ["int r=2;", "r names the incoming position."],
      [
        "sum+=a[r]; sum-=a[r-2];",
        "Remove the value exactly one width behind r.",
      ],
      ["cout << sum;", "Only indices 1 and 2 remain."],
    ],
    headers: ["iostream", "vector"],
  },
  31.1: {
    title: "Read a lower median",
    goal: "Look at the largest item in the lower half.",
    answer: "3",
    other: "1",
    why: "A reverse iterator starts at the largest element of an ascending multiset.",
    lines: [
      [
        "multiset<int> low{1,3}, high{5,8};",
        "Assume the halves are balanced and every low value is at most every high value.",
      ],
      [
        "cout << *low.rbegin();",
        "Dereference the first reverse iterator. Ensure low is nonempty after rebalancing.",
      ],
    ],
    headers: ["iostream", "set"],
  },
  32.1: {
    title: "Allocate a grid",
    goal: "Represent a DP state with a row and column.",
    answer: "5",
    other: "0",
    why: "Each row is a separate vector. The top and left neighbours both contribute.",
    lines: [
      [
        "vector<vector<int>> dp(2, vector<int>(3,0));",
        "Make two independent rows of three zeros.",
      ],
      ["dp[0][1]=2; dp[1][0]=3;", "Use row first, column second."],
      [
        "dp[1][1]=dp[0][1]+dp[1][0];",
        "Access both neighbours only when the indices are valid.",
      ],
      ["cout << dp[1][1];", "The destination is in the second row."],
    ],
    headers: ["iostream", "vector"],
  },
  33.1: {
    title: "Reconstruct a path",
    goal: "Follow predecessors back to a source.",
    answer: "012",
    other: "210",
    why: "The collected path initially runs backwards. reverse flips it.",
    lines: [
      [
        "vector<int> parent{-1,0,1}, path;",
        "Use -1 to mark the end of a valid predecessor chain.",
      ],
      [
        "for (int v=2; v!=-1; v=parent[v]) path.push_back(v);",
        "The condition prevents indexing with -1.",
      ],
      [
        "reverse(path.begin(),path.end());",
        "Reorder the entire vector in place.",
      ],
      ["for (int v : path) cout << v;", "Print from source to destination."],
    ],
    headers: ["iostream", "vector", "algorithm"],
  },
  34.1: {
    title: "Build a min-heap",
    goal: "Extract the smallest tentative distance first.",
    answer: "7",
    other: "3",
    why: "The node with distance 2 wins even though its identifier is larger.",
    lines: [
      [
        "using Entry=pair<long long,int>;",
        "Define a short type name for distance and node.",
      ],
      [
        "priority_queue<Entry,vector<Entry>,greater<Entry>> q;",
        "greater puts the smallest pair on top. The default would give the largest.",
      ],
      [
        "q.emplace(8,3); q.emplace(2,7);",
        "Construct pairs directly from their fields.",
      ],
      [
        "auto [dist,node]=q.top(); q.pop();",
        "Copy before removing the top entry.",
      ],
      ["cout << node;", "The second field names the vertex."],
    ],
    headers: ["iostream", "vector", "utility", "queue", "functional"],
  },
  35.1: {
    title: "Follow a DSU parent",
    goal: "Find the representative of a connected set.",
    answer: "0",
    other: "1",
    why: "The immediate parent of 2 still has its own parent.",
    lines: [
      ["vector<int> p{0,0,1};", "Each root points to itself."],
      [
        "auto root=[&p](int v){",
        "Capture the vector by reference to avoid copying it.",
      ],
      [
        "    while (p[v]!=v) v=p[v];",
        "Follow parent links until reaching a fixed point.",
      ],
      ["    return v;", "Return the representative by value."],
      ["};", "End the lambda assignment."],
      ["cout << root(2);", "Call this lookup on vertex 2."],
    ],
    headers: ["iostream", "vector"],
  },
  36.1: {
    title: "Double an ancestor jump",
    goal: "Compose two equal parent jumps.",
    answer: "0",
    other: "1",
    why: "Two jumps from 2 visit 1 and then 0.",
    lines: [
      [
        "vector<vector<int>> up(2, vector<int>(3));",
        "Use a row per jump power and a column per node.",
      ],
      [
        "up[0]={0,0,1};",
        "The first row gives direct parents. The root points to itself.",
      ],
      ["int v=2;", "Choose the starting vertex."],
      [
        "up[1][v]=up[0][up[0][v]];",
        "Evaluate the inner lookup first, then use that parent as an index.",
      ],
      ["cout << up[1][v];", "This entry represents a two-edge jump."],
    ],
    headers: ["iostream", "vector"],
  },
  37.1: {
    title: "Walk a Fenwick prefix",
    goal: "Clear the lowest set bit to reach the next block.",
    answer: "64",
    other: "65",
    why: "6 in binary is 110. Removing 010 leaves 100.",
    lines: [
      [
        "for (int i=6; i>0; i-=i&-i)",
        "On standard contest machines i & -i isolates the lowest set bit. Subtract it after each pass.",
      ],
      [
        "    cout << i;",
        "Read the one-based block at i. Stop before index zero.",
      ],
    ],
    headers: ["iostream"],
  },
  38.1: {
    title: "Stamp a subtree",
    goal: "Convert a traversal into a half-open interval.",
    answer: "3",
    other: "4",
    why: "The exit time is exclusive. The timer advances only on entry.",
    lines: [
      ["int timer=4;", "Four vertices have already been entered."],
      [
        "int tin=timer++;",
        "Post-increment stores the old value then advances the clock.",
      ],
      ["timer+=2;", "Simulate visits to two descendants."],
      ["int tout=timer;", "Save the next free timestamp."],
      ["cout << tout-tin;", "The difference includes the subtree root."],
    ],
    headers: ["iostream"],
  },
  39.1: {
    title: "Mark multiples",
    goal: "Use a stepped loop to cross out composite numbers.",
    answer: "9",
    other: "6",
    why: "Smaller multiples of 3 already have a smaller prime factor.",
    lines: [
      ["int p=3, n=11;", "Assume smaller primes were processed first."],
      [
        "for (long long j=1LL*p*p; j<=n; j+=p)",
        "Start at the square with wide arithmetic, then step by p.",
      ],
      [
        "    cout << j;",
        "A sieve would mark each index instead of printing it.",
      ],
    ],
    headers: ["iostream"],
  },
  40.1: {
    title: "Cache factorials",
    goal: "Reuse a previous product under a modulus.",
    answer: "3",
    other: "6",
    why: "4 factorial is 24, which leaves 3 modulo 7.",
    lines: [
      [
        "vector<long long> fact(5,1);",
        "The starting value also sets zero factorial to one.",
      ],
      [
        "for (int i=1; i<=4; ++i) fact[i]=fact[i-1]*i%7;",
        "Multiply the previous residue by i before reducing.",
      ],
      ["cout << fact[4];", "Each stored entry can be reused in constant time."],
    ],
    headers: ["iostream", "vector"],
  },
  41.1: {
    title: "Print an expectation",
    goal: "Keep the fractional part of an average.",
    answer: "1.50",
    other: "1.00",
    why: "The decimal point in 2.0 forces floating-point division before assignment.",
    lines: [
      [
        "double mean=(1+2)/2.0;",
        "Average two equally likely values using a floating-point divisor.",
      ],
      [
        "cout << fixed << setprecision(2) << mean;",
        "fixed makes the precision count digits after the decimal point.",
      ],
    ],
    headers: ["iostream", "iomanip"],
  },
  42.1: {
    title: "Follow a border",
    goal: "Fall back to a shorter matching prefix after a mismatch.",
    answer: "1",
    other: "2",
    why: "The fallback length comes from the last matched position, j minus one.",
    lines: [
      [
        'string s="aaab";',
        "The first three letters match a run of a characters.",
      ],
      [
        "vector<int> pi{0,1,2};",
        "Each entry stores the longest proper prefix also ending at that position.",
      ],
      ["int j=pi.back();", "Begin with two matched characters."],
      [
        "if (j>0 && s[3]!=s[j]) j=pi[j-1];",
        "Take one fallback step. A full scan repeats while the mismatch persists.",
      ],
      ["cout << j;", "This is the intermediate length after one step."],
    ],
    headers: ["iostream", "vector", "string"],
  },
  43.1: {
    title: "Compare suffix keys",
    goal: "Sort starting positions by two consecutive ranks.",
    answer: "1",
    other: "0",
    why: "The equal first ranks force a comparison of 0 against 2.",
    lines: [
      [
        "vector<int> rankAt{2,2,0};",
        "Each rank stands for a fixed-length block.",
      ],
      [
        "auto key=[&](int i){ return make_pair(rankAt[i],rankAt[i+1]); };",
        "Construct a pair from two valid adjacent slots. Pad missing second blocks in a full implementation.",
      ],
      [
        "cout << (key(1)<key(0));",
        "Parentheses compare the pairs before sending the boolean to cout.",
      ],
    ],
    headers: ["iostream", "vector", "utility"],
  },
  44.1: {
    title: "Name point coordinates",
    goal: "Use a small struct for an orientation test.",
    answer: "6",
    other: "-6",
    why: "The determinant is positive for this counterclockwise turn.",
    lines: [
      [
        "struct Point { long long x,y; };",
        "Name two fields and end the type definition with a semicolon.",
      ],
      ["Point a{2,0}, b{0,3};", "These vectors share the origin."],
      [
        "cout << a.x*b.y-a.y*b.x;",
        "Dot selects a field. Check that both products and their difference fit the type.",
      ],
    ],
    headers: ["iostream"],
  },
  45.1: {
    title: "Shift a bitset",
    goal: "Track several reachable subset sums at once.",
    answer: "1",
    other: "0",
    why: "The shift moves the bit at 2 to 5 while OR keeps earlier sums.",
    lines: [
      ["bitset<8> can;", "Eight positions start clear."],
      ["can.set(0); can.set(2);", "Sums 0 and 2 are already reachable."],
      [
        "can |= can << 3;",
        "Shift a copy by weight 3 and merge it into the original. Bits beyond position 7 are lost.",
      ],
      [
        "cout << can.test(5);",
        "test returns a boolean for an in-range position.",
      ],
    ],
    headers: ["iostream", "bitset"],
  },
  46.1: {
    title: "Update a lazy node",
    goal: "Keep a deferred addition next to its segment sum.",
    answer: "16",
    other: "12",
    why: "A change of two applies to each of the three elements.",
    lines: [
      [
        "struct Node { long long sum, lazy; };",
        "Store an aggregate and a pending per-element increment.",
      ],
      ["Node node{10,0};", "Start with no pending addition."],
      [
        "auto apply=[](Node& n, int len, long long d){",
        "A reference parameter changes the caller’s node.",
      ],
      [
        "    n.sum+=len*d; n.lazy+=d;",
        "Adjust the total now and record what children still need.",
      ],
      ["};", "Close the function object."],
      [
        "apply(node,3,2); cout << node.sum;",
        "The children can receive the pending change later.",
      ],
    ],
    headers: ["iostream"],
  },
  47.1: {
    title: "Update residual edges",
    goal: "Record how much flow can be sent back.",
    answer: "2",
    other: "3",
    why: "The forward edge keeps three units. The reverse edge gains two.",
    lines: [
      [
        "int cap[2][2]{};",
        "Empty braces zero-initialize this small fixed matrix.",
      ],
      ["cap[0][1]=5;", "Set the initial forward capacity."],
      ["int f=2;", "Choose a feasible flow amount."],
      [
        "cap[0][1]-=f; cap[1][0]+=f;",
        "Reverse the indices for the cancellation edge.",
      ],
      ["cout << cap[1][0];", "Read the newly available reverse capacity."],
    ],
    headers: ["iostream"],
  },
  48.1: {
    title: "Evaluate a line",
    goal: "Represent a DP candidate as a callable formula.",
    answer: "11",
    other: "14",
    why: "Substitute x equal to 4 into 2 times x plus 3.",
    lines: [
      ["struct Line {", "Group coefficients and their evaluation rule."],
      [
        "    long long m,b;",
        "Use wide fields and verify bounds before multiplying.",
      ],
      [
        "    long long at(long long x) const { return m*x+b; }",
        "The trailing const promises the method leaves the object unchanged.",
      ],
      ["};", "Finish the type definition."],
      [
        "Line line{2,3}; cout << line.at(4);",
        "Call the method on these coefficients.",
      ],
    ],
    headers: ["iostream"],
  },
  49.1: {
    title: "Keep an undo log",
    goal: "Restore a modified slot from a stack of changes.",
    answer: "4",
    other: "9",
    why: "The log stores the old value before the write.",
    lines: [
      ["vector<int> a{4};", "Choose one mutable array slot."],
      [
        "vector<pair<int,int>> history;",
        "Each pair records a position and its previous value.",
      ],
      [
        "history.emplace_back(0,a[0]); a[0]=9;",
        "Append the record before overwriting the slot.",
      ],
      [
        "auto [i,old]=history.back(); history.pop_back();",
        "Copy the newest record before removing it.",
      ],
      ["a[i]=old; cout << a[0];", "Restore changes in reverse order."],
    ],
    headers: ["iostream", "vector", "utility"],
  },
  50.1: {
    title: "Read a grader interface",
    goal: "Practise receiving a sorted array and its length from a grader.",
    answer: "5",
    other: "9",
    why: "Index (3 minus 1) divided by 2 is 1. This selects the middle coordinate.",
    lines: [
      [
        "auto middle=[](int n, const int x[]){",
        "A tiny stand-in for a grader function. The array parameter does not carry a length, so pass n separately.",
      ],
      [
        "    return x[(n-1)/2];",
        "Assume a nonempty sorted array. Integer division selects the lower middle for even lengths.",
      ],
      [
        "};",
        "For submission use the official function signature and return the requested result.",
      ],
      [
        "int positions[]{1,5,9};",
        "The compiler infers three elements from the initializer.",
      ],
      [
        "cout << middle(3,positions);",
        "Only this local demonstration prints. The grader calls your function directly.",
      ],
    ],
    headers: ["iostream"],
  },
};
