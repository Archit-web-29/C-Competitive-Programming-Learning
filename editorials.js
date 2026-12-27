const editorials = {
  11: {
    title: "Read the last digit",
    body: "Run exactly k steps. A zero at the end lets you drop a digit by integer division by ten. Otherwise subtract one. Each step uses the new value, so you cannot subtract k in one go.",
    example: "512 with four steps becomes 511, 510, 51, 50.",
    time: "k",
    space: "1",
  },
  12: {
    title: "Average the percentages",
    body: "Imagine each drink has volume 100. The total juice is the sum of the percentages, and the combined volume is 100n. Converting back to percent cancels the 100. Divide using floating point.",
    example: "0 and 25 give 12.5. Integer division would lose half a point.",
    time: "n",
    space: "1",
  },
  13: {
    title: "Measure after boarding",
    body: "Start empty. At each stop subtract the passengers who leave, add those who enter, then update the peak. The peak is necessary because those passengers rode together, and sufficient because no segment carries more.",
    example: "When 3 leave a tram of 5 and 4 board, count 6, never 9.",
    time: "n",
    space: "1",
  },
  14: {
    title: "Spend officers once",
    body: "Treat recruits as unused capacity. Add a positive event to the pool. For a crime, spend one officer if possible, otherwise count one untreated crime. Future recruits cannot fix a past shortage.",
    example:
      "For −1, 2, −1, exactly one crime goes untreated and one officer remains.",
    time: "n",
    space: "1",
  },
  15: {
    title: "Seed both records",
    body: "Use the first score as both the minimum and maximum. Every later score breaks a record only if strictly outside that interval. Extend the interval after counting, so it always describes exactly the games already seen.",
    example:
      "8, 8, 5, 10 breaks two records. The initial score and ties do not count.",
    time: "n",
    space: "1",
  },
  16: {
    title: "Follow the parity rule",
    body: "Print the current number before testing for 1. Stop at 1, halve even values, and replace odd values with 3n + 1. A 64-bit integer is important because intermediate values can exceed the input.",
    example:
      "Starting at 3 gives 3, 10, 5, 16, 8, 4, 2, 1. Starting at 1 prints just 1.",
    time: "steps",
    space: "1",
  },
  17: {
    title: "Peel off digits",
    body: "For each test case, start a new sum. Add the remainder modulo 10 and divide the number by 10, rounding down. This partitions the original digits into the suffix already counted and the prefix still to process.",
    example:
      "507 contributes 7, then 0, then 5. A zero input naturally leaves the sum at zero.",
    time: "digits",
    space: "1",
  },
  18: {
    title: "Build the reverse from the right",
    body: "Pop the last digit with modulo 10. Appending it to a decimal answer means multiplying the answer by 10 and adding the digit. Reset the answer between cases. Leading zeroes vanish naturally.",
    example: "1200 gives partial answers 0, 0, 2, 21.",
    time: "digits",
    space: "1",
  },
  19: {
    title: "Keep the whole tie group",
    body: "Read the kth score at index k − 1. Count everyone with a positive score at least that high. Sorting is already guaranteed, so every qualifier lies in a prefix, which can extend past k.",
    example:
      "For 5, 4, 4, 0 and k = 2, three qualify. When the threshold is zero, still exclude zeros.",
    time: "n",
    space: "1",
  },
  20: {
    title: "Subtract what you see",
    body: "The full range sums to n(n + 1)/2. Subtract each supplied value exactly once. Every present number cancels, leaving only the missing one. Promote to 64 bits before multiplying.",
    example: "For n = 5 and values 2, 3, 1, 5, subtract 11 from 15 to get 4.",
    time: "n",
    space: "1",
  },
  21: {
    title: "Count the hidden letters",
    body: "Keep words of length at most ten intact. For longer words, keep both ends and insert the decimal length minus two between them. Write the pieces separately to avoid adding character codes.",
    example:
      "localization has 12 letters and becomes l10n. A ten-letter word stays unchanged.",
    time: "total letters",
    space: "1",
  },
  22: {
    title: "Choose the cheaper conversion",
    body: "Count uppercase letters. Making the word lowercase changes exactly that many characters, while uppercase changes the remaining letters. Choose uppercase only for a strict uppercase majority, then convert the entire word.",
    example:
      "HoUse has two uppercase and three lowercase letters. Output house. A tie also goes lowercase.",
    time: "n",
    space: "1",
  },
  23: {
    title: "Compare the first difference",
    body: "Scan both strings together, folding each character to lowercase. At the first unequal pair, output −1 or 1 according to their order. Later characters cannot affect lexical order. Output 0 if the loop ends without a difference.",
    example: "aBc and ABd agree until c versus d, so the answer is −1.",
    time: "n",
    space: "1",
  },
  24: {
    title: "Mirror each index",
    body: "Check lengths before indexing. Compare position i of the first word with position n − 1 − i of the second. One mismatch disproves the translation. If all pairs match, the definition of reversal is satisfied.",
    example: "code and edoc match. code and doc fail immediately on length.",
    time: "n",
    space: "1",
  },
  25: {
    title: "One running lead",
    body: "Add one for every A and subtract one for every D. After the scan, the counter equals Anton’s wins minus Danik’s. Use its sign to choose Anton, Danik or Friendship.",
    example: "ADDA ends at zero, so print Friendship.",
    time: "n",
    space: "1",
  },
  26: {
    title: "Keep one stone per run",
    body: "In a block of k identical stones, at most one can stay without touching an equal stone. Count each adjacent equal pair in the original string. That gives k − 1 removals per block, leaving different colors at every boundary.",
    example: "RRBGG has two equal pairs. Removing two stones leaves RBG.",
    time: "n",
    space: "1",
  },
  27: {
    title: "Find the boundaries",
    body: "Start with one group for the first magnet. Each following magnet starts another group exactly when its orientation differs from the previous one. Counting changes avoids storing the stack.",
    example:
      "10, 10, 01, 10 forms three groups, even though only two orientations occur.",
    time: "n",
    space: "1",
  },
  28: {
    title: "Track the run and the record",
    body: "The current run ends at the character you just read. Extend it on a match and restart at one on a change. Update the best length at every step, including the final character.",
    example:
      "ACCGGG gives run lengths 1, 1, 2, 1, 2, 3. The longest run ends at the boundary.",
    time: "n",
    space: "1",
  },
  29: {
    title: "Reset only on a zero day",
    body: "Scan each person’s array independently. A positive value adds one day, regardless of the number of solves. A zero breaks the streak. Compare the two maximum lengths, printing Om, Addy or Draw.",
    example:
      "A sequence of 9, 0, 1, 1 has best length 2. The nine solves only count as one day.",
    time: "n",
    space: "1",
  },
  30: {
    title: "Cancel opposite bits",
    body: "Every operation deletes one zero and one one, so the difference between their counts is invariant. Whenever both kinds remain there must be a boundary where two unlike bits touch. Keep canceling until just the excess survives.",
    example:
      "00101 has three zeros and two ones. One bit survives in every complete reduction.",
    time: "n",
    space: "1",
  },
  31: {
    title: "Count distinct letters",
    body: "Use a Boolean slot per lowercase letter and count how many slots become true. Repeated letters contribute once. Even cardinality selects CHAT WITH HER! and odd cardinality selects IGNORE HIM!",
    example:
      "anna contains two different letters despite having four characters.",
    time: "n",
    space: "1",
  },
  32: {
    title: "Ignore punctuation",
    body: "Read the whole line, including spaces. Mark only lowercase letters in a fixed alphabet table. Braces, commas and spaces never affect the count. Count the marked slots after scanning.",
    example: "{a, b, a} has two letters. {} has none.",
    time: "n",
    space: "1",
  },
  33: {
    title: "Keep each color once",
    body: "Insert all four colors into a set. Each distinct color already supplies one usable shoe. Every remaining slot needs one replacement with a fresh color, giving 4 minus the set size.",
    example: "1, 1, 2, 1 has two colors, so buy two shoes.",
    time: "1",
    space: "1",
  },
  34: {
    title: "Fold the alphabet",
    body: "Convert letters to one case before indexing a 26-slot table. The sentence is a pangram exactly when all 26 slots are marked. A long sentence can still miss a letter.",
    example:
      "Both A and a mark slot zero. Fewer than 26 input letters can never fill all the slots.",
    time: "n",
    space: "1",
  },
  35: {
    title: "Take the union of levels",
    body: "Allocate a visited slot for every level from 1 to n. Mark levels from both lists, then test each slot. Counting list lengths alone double-counts levels both players know.",
    example:
      "With n = 3, lists [1,2] and [2] still miss level 3 even though the lengths sum to 3.",
    time: "n + p + q",
    space: "n",
  },
  36: {
    title: "Balance letter inventories",
    body: "Add frequencies for both names and subtract the letters in the pile. All balances must end at zero. Positive balances mean absent letters and negative ones mean leftovers.",
    example:
      "AB and A require two As and one B. ABB has the right length but the wrong inventory.",
    time: "total letters",
    space: "1",
  },
  37: {
    title: "Use the first three values",
    body: "At least two of the first three elements equal the common value. Choose that majority, then scan for the single different element. Report its one-based index.",
    example: "For 7, 3, 3, 3 the majority is 3, and the answer is 1.",
    time: "n",
    space: "1",
  },
  38: {
    title: "Save one position per parity",
    body: "Count evens and odds and remember the last one-based index of each. The parity occurring exactly once has only one possible stored position. Compare parity, not the actual numbers.",
    example: "2, 4, 9, 6 gives the unique odd position 3.",
    time: "n",
    space: "1",
  },
  39: {
    title: "Reverse the arrows",
    body: "The ith input names the person who received a gift from i. Assign giver[recipient] = i. Each recipient occurs precisely once, so every output slot gets a unique value. Print slots in recipient order.",
    example: "For recipients 2, 3, 1, the corresponding givers are 3, 1, 2.",
    time: "n",
    space: "n",
  },
  40: {
    title: "Make three queues",
    body: "Put every student’s one-based index into the list for their skill. The smallest list size bounds the number of complete teams. Taking the ith member of each list attains this bound without reusing anyone.",
    example:
      "Groups of sizes 3, 1, 2 can supply one team. If any group is empty, print zero.",
    time: "n",
    space: "n",
  },
  41: {
    title: "Process withdrawals in order",
    body: "For each customer compare their request with the current balance. If affordable, print 1 and subtract the amount. Otherwise print 0 and leave the balance alone so a later smaller request may succeed.",
    example: "With 5 units and requests 6, 3, 2 the answer is 011.",
    time: "n",
    space: "1",
  },
  42: {
    title: "Count row and column moves",
    body: "Locate the one. Its row and column distances from the center add because a swap changes only one coordinate by one. Moving straight to the center along each axis reaches this lower bound.",
    example:
      "A one at zero-based (0,4) needs two row swaps and two column swaps.",
    time: "1",
    space: "1",
  },
  43: {
    title: "Check every landing",
    body: "Begin at the origin and change one coordinate by one for each command. Test for (1,1) after every move and remember success. Checking only the ending position misses visits along the way.",
    example: "URU reaches the target on step two, then leaves it. Answer YES.",
    time: "n",
    space: "1",
  },
  44: {
    title: "Count ordered fixtures",
    body: "For each host i and visitor j compare the host’s home color with the visitor’s away color. Count matches with i different from j. Each ordered pair represents its own game.",
    example:
      "If team A wears 1 at home and B wears 1 away, the fixture at A counts even if the reverse fixture does not.",
    time: "n²",
    space: "n",
  },
  45: {
    title: "Count each dragon once",
    body: "Scan dragon numbers 1 through d. Count a dragon when any of the four divisibility tests succeeds. A logical OR prevents multiple counts for overlapping damage schedules.",
    example: "Dragon 12 is divisible by both 3 and 4 but contributes just one.",
    time: "d",
    space: "1",
  },
  46: {
    title: "Search in increasing order",
    body: "Start at the next year. Extract its four digits and check that none repeats. Stop at the first valid candidate. Testing in increasing order proves there is no smaller valid answer.",
    example:
      "1987 is followed by 2013 as the first year with four different digits.",
    time: "years tried",
    space: "1",
  },
  47: {
    title: "Simulate a simultaneous second",
    body: "Scan left to right. Swap each BG into GB and skip both positions after the swap. Otherwise advance by one. Original BG pairs cannot overlap, and skipping prevents a boy from moving twice in a second.",
    example:
      "BGG becomes GBG in one second. Without the skip it would incorrectly become GGB.",
    time: "n × t",
    space: "n",
  },
  48: {
    title: "Use the closest extremes",
    body: "Choose the leftmost tallest soldier and the rightmost shortest. Their distances to the front and back sum to the cost, except when the tallest starts to the right of the shortest. Then their crossing swap helps both, so subtract one.",
    example:
      "For 1, 2, 3 the two distances sum to 4 and crossing saves one. The answer is 3.",
    time: "n",
    space: "1",
  },
  49: {
    title: "Raise only the valleys",
    body: "Keep the last corrected value. When the next number is smaller, pay the difference and keep the last value. Otherwise adopt the new number. Raising a value more than necessary can only increase future requirements.",
    example: "3, 2, 5, 1 needs 1 + 4 increments. Use a 64-bit total.",
    time: "n",
    space: "1",
  },
  50: {
    title: "Restart after a drop",
    body: "Maintain the length of the longest nondecreasing run ending at the current position. Extend on equality or increase. A strict drop forces a fresh start. The maximum ending length is the answer.",
    example: "1, 2, 2, 1 has a best run of three. Equal neighbors are allowed.",
    time: "n",
    space: "1",
  },
  51: {
    title: "Sort the columns",
    body: "At each height the same number of cubes survive the gravity shift, packed against the right edge. Therefore the final heights are the original multiset arranged from shortest to tallest.",
    example: "3, 2, 1, 2 becomes 1, 2, 2, 3. There is no need to build a grid.",
    time: "n log n",
    space: "n",
  },
  52: {
    title: "Count three possible terms",
    body: "The expression contains only 1, 2, 3 and plus signs. Count each digit and emit that many copies in ascending order. Print a separator before every term except the first.",
    example: "3+1+2+1 becomes 1+1+2+3 without a trailing plus.",
    time: "n",
    space: "1",
  },
  53: {
    title: "Count transitions after sorting",
    body: "Sort the numbers so every equal group is contiguous. Count the first element and every element different from its immediate predecessor. Each distinct value starts exactly one group.",
    example: "Sorting 2, 3, 2, 2 gives 2, 2, 2, 3, which has two groups.",
    time: "n log n",
    space: "n",
  },
  54: {
    title: "Check for duplicates",
    body: "A strictly increasing array cannot contain two equal numbers. Conversely, sorting distinct numbers always produces strict increases. Sort and reject the first neighboring equality.",
    example: "2, 1, 3 can be rearranged. 1, 3, 1 cannot.",
    time: "n log n",
    space: "n",
  },
  55: {
    title: "Compare adjacent skills",
    body: "Sort horse skills and minimize the difference of neighboring values. A nonadjacent gap is the sum of smaller nonnegative adjacent gaps, so it cannot improve the minimum.",
    example: "For 1, 7, 5, 5 the adjacent equal skills give zero.",
    time: "n log n",
    space: "n",
  },
  56: {
    title: "Slide over sorted puzzles",
    body: "Sort the m puzzle sizes. For each possible first puzzle, the next n − 1 smallest choices minimize the largest size. Compare the endpoint difference in each length-n window.",
    example:
      "With sizes 2, 4, 5, 9 and n = 3, compare 5 − 2 with 9 − 4. Choose 3.",
    time: "m log m",
    space: "m",
  },
  57: {
    title: "Take the largest coins first",
    body: "Sort descending and accumulate coins until twice the taken sum exceeds the total. For any fixed count, the largest coins give the greatest possible sum, so the first successful count is minimal.",
    example: "For 4, 2, 2 a single 4 is only a tie. Two coins are necessary.",
    time: "n log n",
    space: "n",
  },
  58: {
    title: "Fight in strength order",
    body: "Sort dragons by required strength. If your current strength is strictly greater, take the bonus and continue. If the weakest remaining enemy is too strong, every other enemy is also impossible. Bonuses never reduce strength.",
    example:
      "Starting strength 5 cannot defeat a dragon of strength 5. Equality loses.",
    time: "n log n",
    space: "n",
  },
  59: {
    title: "Pair the mismatches",
    body: "Use zero-based positions. Count odd values on even positions and even values on odd positions separately. Swapping one of each fixes two errors. Unequal counts leave errors that swaps can never repair.",
    example: "1, 0, 2, 3 has one error of each type and needs one swap.",
    time: "n",
    space: "1",
  },
  60: {
    title: "Validate the shape",
    body: "Check mirror equality. Before the middle, start at 1 and allow each step to stay equal or rise by exactly one. Require the peak to be 7. Symmetry then supplies the matching descent without skipped colors.",
    example: "1, 2, 4, 7, 4, 2, 1 is symmetric but skips 3, 5 and 6.",
    time: "n",
    space: "n",
  },
  61: {
    title: "Recover the hidden third number",
    body: "Sort the seven sums. For positive A ≤ B ≤ C the smallest two entries must be A and B, and the largest is A + B + C. Subtract the first two from the last to recover C. The third entry might instead be A + B.",
    example: "For 2, 3, 5, 8, 10, 11, 13 the hidden triple is 2, 3, 8.",
    time: "1",
    space: "1",
  },
  62: {
    title: "Enclose both rectangles",
    body: "Find the smallest left and bottom coordinates and the largest right and top coordinates. Any containing square must span both the width and the height. Squaring the larger span gives the minimum area because the shorter side can simply be extended.",
    example:
      "If the bounding rectangle is 6 by 4, a square of side 6 suffices. Print 36.",
    time: "1",
    space: "1",
  },
  63: {
    title: "Try both directions",
    body: "Compare the direct distance with the cost of walking to each endpoint and continuing from the other. Teleportation costs nothing, and using it more than once only creates an unnecessary detour. Use absolute differences.",
    example:
      "From 2 to 12 with endpoints 10 and 3, entering at 3 costs 1 + 2, much less than walking 10.",
    time: "1",
    space: "1",
  },
  64: {
    title: "Scale one row at a time",
    body: "Replace every character by k copies, then print the expanded row k times. This maps each original cell to exactly one k by k square. You can stream rows without storing the entire enlarged grid.",
    example: "At scale 2, the row X. becomes XX.. on each of two lines.",
    time: "rows × columns × k²",
    space: "columns × k",
  },
  65: {
    title: "Wrap at a word boundary",
    body: "Track the letters on the current line, excluding spaces. If the next word would exceed K, print a newline and reset the count first. Otherwise add a space only if the line already has a word. Greedily filling the line follows the required formatting rule.",
    example:
      "With K = 5, “a good dog” becomes “a good” on the first line and “dog” on the second. Spaces are free.",
    time: "total letters",
    space: "longest word",
  },
  66: {
    title: "Work down from Platinum",
    body: "The increase in Platinum must have crossed the Gold boundary. Add that flow to Gold’s net increase to find the Silver-to-Gold count. Repeat for Silver. Print the three results from lowest boundary to highest.",
    example:
      "If Platinum gains two and Gold loses one, one cow must have entered Gold. A net loss can hide promotions.",
    time: "1",
    space: "1",
  },
  67: {
    title: "Remember each cow separately",
    body: "Initialize every last side to unknown. A sighting proves one necessary crossing only when a previous sighting of that cow exists on the other side. Update its side even when nothing changed. No extra crossings are forced between equal sightings.",
    example: "Seeing cow 3 on sides 0, 0, 1, 0 proves two crossings.",
    time: "n",
    space: "1",
  },
  68: {
    title: "Transfer the smaller capacity",
    body: "On pour i choose source i modulo 3 and the following bucket as destination. Move the smaller of available milk and free space. Subtract and add the same amount, preserving total milk. Repeat exactly 100 times.",
    example:
      "A source with 8 units pouring into a 10-unit bucket holding 7 can move only 3.",
    time: "1",
    space: "1",
  },
  69: {
    title: "Simulate all starting shells",
    body: "Try each of the three initial pebble positions. For every swap, move the pebble if it was under either affected shell. Compare the new position to the guess after the swap. The best of the three scores covers every legal start.",
    example:
      "With the pebble at 1, swapping 1 and 3 makes a guess of 3 correct.",
    time: "n",
    space: "1",
  },
  70: {
    title: "Watch for alphabet restarts",
    body: "Map each letter to its position in the cow alphabet. A later letter can stay in the current pass only if its rank strictly increases. Otherwise start a new pass. Every restart is necessary, and one new pass always suffices.",
    example:
      "In the ordinary alphabet, aba needs two passes and aa also needs two.",
    time: "n",
    space: "1",
  },
  71: {
    title: "Sweep the milking times",
    body: "At each start add the bucket demand and at each end subtract it. Sweep the times in order, accumulating changes and tracking the maximum. The peak is necessary and sufficient because finished cows release their buckets for reuse.",
    example:
      "Intervals [1,4) needing 3 and [2,5) needing 2 overlap at time 2, so at least 5 buckets are required.",
    time: "n + T",
    space: "T",
  },
  72: {
    title: "Take a maximum for each block",
    body: "Count letters in each of the two words on a block. For each letter add the larger of the two counts to the global inventory. Either face may be chosen, and different blocks can independently choose the face using more of that letter.",
    example:
      "For faces aba and bbb reserve two As and three Bs. Adding both word counts would overestimate.",
    time: "total letters",
    space: "1",
  },
  73: {
    title: "Undo the shuffle",
    body: "If a cow goes from position i to a[i], then the previous occupant of i is the current occupant of a[i]. Compute all previous positions into a second array before swapping the buffers. Repeat three times to reverse three shuffles.",
    example:
      "For mapping 2, 3, 1 and final IDs A, B, C, one reversal yields B, C, A.",
    time: "n",
    space: "n",
  },
  74: {
    title: "Search one column at a time",
    body: "For each genome position, mark the bases seen among spotted cows. Check the plain cows for a marked base there. The column distinguishes the groups exactly when their sets of bases are disjoint.",
    example:
      "Sets {A,G} and {C,T} distinguish the groups. A single shared G would rule the column out.",
    time: "n × m",
    space: "n × m",
  },
  75: {
    title: "Compare rankings by cow ID",
    body: "Invert each practice ranking so you can look up any cow’s position. For each pair, take the first session’s order as the reference. Keep the pair only if every other session agrees. Test each unordered pair once.",
    example:
      "If 2 always beats 1 but switches order with 3, only the first comparison is consistent.",
    time: "k × n²",
    space: "k × n",
  },
  76: {
    title: "Keep exact averages",
    body: "Enumerate each interval while accumulating its sum. Look for an element x satisfying x times the interval length equals the sum. Stop on the first match, since a qualifying interval counts only once. Small bounds permit the inner scan.",
    example:
      "The interval 1, 2, 3 works because 2 × 3 = 6. The pair 1, 2 fails even though integer division would return 1.",
    time: "n³",
    space: "n",
  },
  77: {
    title: "Try every gesture labeling",
    body: "Assign the three numeric labels to rock, paper and scissors in all six orders. For each assignment replay every round and count wins for the first cow under the usual cyclic rules. One assignment must be used for the entire log.",
    example:
      "If one round says 1 beats 2 and another reverses them, a fixed labeling cannot make both wins.",
    time: "n",
    space: "n",
  },
  78: {
    title: "Include cows with no entries",
    body: "Initialize totals for all seven named cows before reading the log. Find the minimum, then the smallest strictly larger total. Print its owner only when exactly one cow has that value. Otherwise print Tie.",
    example:
      "Totals 0, 0, 2, 2, 4, 5, 9 give Tie because second place from the bottom is shared.",
    time: "n",
    space: "1",
  },
  79: {
    title: "Look for alternating endpoints",
    body: "Store both positions of every letter. For each pair of cows check whether exactly one endpoint of the second lies strictly between the first cow’s endpoints. This alternation forces their chords to cross. Count each pair only once.",
    example:
      "ABAB crosses. ABBA nests one pair inside the other, so there is no crossing.",
    time: "26²",
    space: "26",
  },
  80: {
    title: "Guard each crane command",
    body: "Track the crane’s column and whether it holds a box. Ignore illegal moves, picks from empty stacks, picks when full-handed, and drops onto full stacks or from empty hands. Stop at command zero. Each valid pick or drop transfers exactly one box.",
    example:
      "With stacks [1,0] and limit 1, commands 3,2,4,0 move one box to the right, giving [0,1].",
    time: "n + commands",
    space: "n",
  },
  81: {
    title: "Fix one pail count",
    body: "Try i from zero through floor(M/X). With i small pails fixed, the largest fitting number of other pails is floor((M − iX)/Y). Maximize the filled volume. Any solution with fewer Y pails for that i cannot improve it.",
    example: "For 4, 7 and capacity 15, two 4s and one 7 fill it exactly.",
    time: "1 + M/X",
    space: "1",
  },
  82: {
    title: "Bound the largest difference",
    body: "Sort the sizes. For a fixed left endpoint, extend the right endpoint while the difference stays at most K. All sizes in between also fit. When the left endpoint advances the right endpoint never needs to retreat.",
    example:
      "For 1, 3, 4, 6 and K = 2 the best size is 2. A gap of exactly K is allowed.",
    time: "n log n",
    space: "n",
  },
  83: {
    title: "Choose the right angle",
    body: "Try every point as the corner. Find the farthest point in its row and the farthest point in its column. Their distances multiply to twice the area, and the two choices are independent. Ignore a corner missing either direction.",
    example:
      "Points (1,1), (5,1), (1,4) give 4 × 3 = 12. Do not divide by two.",
    time: "n²",
    space: "n",
  },
  84: {
    title: "Measure unique coverage",
    body: "Count how many guards cover each integer time unit in [start,end). Count all units covered at least once. Firing a guard loses exactly the units in their shift with count one, so subtract the smallest such loss.",
    example:
      "Shifts [1,4) and [2,6) cover five units. Removing the first loses only one.",
    time: "n × T",
    space: "n + T",
  },
  85: {
    title: "Test strict wins in both cycles",
    body: "First compare A and B using every pair of faces. Ignore tied rolls. If neither die wins strictly there can be no cycle. Enumerate all four faces of C from 1 to 10 and test whether the loser beats C and C beats the winner.",
    example:
      "If A beats B, the missing edges must be B beating C and C beating A. A draw cannot supply either edge.",
    time: "10⁴ × 4²",
    space: "1",
  },
  86: {
    title: "Guess just the first value",
    body: "Try first values 1 through n in order. Each adjacent sum then forces the next value by subtraction. Reject a candidate immediately if it leaves the range or repeats a value. The first valid permutation is lexicographically smallest.",
    example: "With sums 4, 5 the start 1 forces 3 then 2, giving [1,3,2].",
    time: "n²",
    space: "n",
  },
  87: {
    title: "Expand from each possible bale",
    body: "Sort positions and try each starting bale. Expand left from the outermost newly hit bale with radius 1, then 2, and so on. If a wave hits nothing on that side it stops. Repeat independently to the right. The outermost bale always has the farthest reach in its direction.",
    example:
      "From 0 in [0,1,3,7], the first wave hits 1 and the second hits 3. Radius 3 cannot bridge the final gap of 4.",
    time: "n²",
    space: "n",
  },
  88: {
    title: "Start with the smallest permutation",
    body: "Sort the letters first. Repeatedly visit the current word and advance to the next lexicographic permutation. Equal letters are indistinguishable, so this enumerates each distinct word once. Compute the count with n! divided by the factorial of each letter frequency.",
    example: "aab has 3! / 2! = 3 words, in order aab, aba, baa.",
    time: "n × distinct permutations",
    space: "n",
  },
  89: {
    title: "Choose one subset",
    body: "For every subset compute its sum S. The complement weighs total − S, so minimize the absolute value of total − 2S. A depth-first include-or-skip traversal carries S without rescanning the subset. Use 64-bit totals.",
    example:
      "Weights 2, 3, 6 total 11. Taking 2 and 3 gives a difference of one.",
    time: "2ⁿ",
    space: "n",
  },
  90: {
    title: "Measure depth and complete blocks",
    body: "Add one for an opening symbol and subtract one for a closing symbol. Record the first position of a new maximum depth. Each return to zero ends a complete outer block. Compare its length with the record and keep the earlier start on ties. Print depth, position, length and start using one-based indices.",
    example:
      "For 1 1 2 2 1 2, the depth peaks at 2 on position 2. The longest block has length 4 and starts at 1.",
    time: "n",
    space: "1",
  },
  91: {
    title: "Double the count",
    body: "Begin with one empty string. Each added position independently accepts zero or one, doubling the previous count. Reduce modulo 1,000,000,007 after every multiplication. This keeps values small without affecting the final residue.",
    example:
      "Length 3 gives 2 × 2 × 2 = 8. Never construct the strings themselves.",
    time: "n",
    space: "1",
  },
  92: {
    title: "Consume exponent bits",
    body: "Initialize the result to 1. If the exponent is odd, multiply the result by the base. Square the base and halve the exponent with integer division. The result times the remaining power stays invariant modulo 1,000,000,007. Use 64-bit products.",
    example:
      "For 3⁵ use 3¹ and 3⁴. With exponent zero the answer stays 1, including the specified 0⁰ case.",
    time: "log(b + 2) per query",
    space: "1",
  },
  93: {
    title: "Visit multiples once per divisor",
    body: "Precompute counts up to the maximum query M. For every d add one to positions d, 2d, 3d and so on. A value x is visited exactly by its divisors. Answer each query by lookup.",
    example:
      "12 is reached by 1, 2, 3, 4, 6 and 12. The sieve counts a square root just once.",
    time: "M log M + queries",
    space: "M",
  },
  94: {
    title: "Count the scarce factor",
    body: "Each trailing zero consumes a pair of factors 2 and 5. Factorials contain more twos, so count fives. Sum floor(n/5), floor(n/25) and successive quotients until zero. Divide n repeatedly to avoid overflowing the divisor.",
    example:
      "25! has five multiples of 5, and 25 contributes one extra factor, for six zeros.",
    time: "log₅(n + 1)",
    space: "1",
  },
  95: {
    title: "Separate the parities",
    body: "For n at least 4, print increasing evens followed by increasing odds. Inside either group the difference is 2. The boundary goes from an even number at least 4 down to 1. Handle n = 1 directly. For 2 and 3 no arrangement avoids neighbors differing by one.",
    example: "For n = 4 the sequence 2, 4, 1, 3 has gaps 2, 3, 2.",
    time: "n",
    space: "1",
  },
  96: {
    title: "Check both constraints",
    body: "Each move removes three coins and takes at least one from the smaller pile. The total must be divisible by three and the larger pile cannot exceed twice the smaller. These suffice because the two move counts (2a − b)/3 and (2b − a)/3 are then nonnegative integers.",
    example:
      "2 and 1 work in one move. 5 and 1 also sum to a multiple of three, but the ratio makes them impossible.",
    time: "1 per case",
    space: "1",
  },
  97: {
    title: "Anchor on the diagonal",
    body: "For row y and column x, set k = max(y,x). The diagonal value is k² − k + 1. On even layers add y − x. On odd layers add x − y. This follows the alternating direction of consecutive layers. Use 64-bit multiplication.",
    example:
      "At row 2, column 3 the diagonal is 7. Layer 3 is odd, so add 1 to obtain 8.",
    time: "1 per query",
    space: "1",
  },
  98: {
    title: "Subtract the attacking pairs",
    body: "A k by k board has k²(k² − 1)/2 unordered placements. Every knight attack spans a 2 by 3 or 3 by 2 rectangle. There are two attacks in each such rectangle, giving 4(k − 1)(k − 2) forbidden placements. Print the difference for each k.",
    example: "For k = 3 there are 36 placements and 8 attacks, leaving 28.",
    time: "n",
    space: "1",
  },
  99: {
    title: "Build half the total greedily",
    body: "If n(n + 1)/2 is odd, equality is impossible. Otherwise scan downward from n, taking each number that fits the remaining half. The unused numbers 1 through k can form every sum from zero to k(k + 1)/2, so the remainder stays attainable. Put all skipped values in the other group.",
    example:
      "For n = 7 the target is 14. Take 7, 6, 1. The remaining 2, 3, 4, 5 also sum to 14.",
    time: "n",
    space: "n",
  },
  100: {
    title: "Mirror half the letters",
    body: "Count letter frequencies. More than one odd count is impossible because only the center may be unpaired. Place half of each count on the left, the odd leftover in the middle if needed, then output the left half in reverse.",
    example:
      "AAAACACBA has six As, two Cs and one B. A valid answer is AAACBCAAA.",
    time: "n",
    space: "n",
  },
};
