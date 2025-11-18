#include <iostream>
#include <vector>
#include <set>
#include <algorithm>

using namespace std;

// Function to find second largest unique number in array
int secondLargest(const vector<int> &nums)
{
    set<int> unique_nums(nums.begin(), nums.end()); // unique sorted numbers
    if (unique_nums.size() < 2)
        return -1; // less than two unique nums

    auto it = unique_nums.rbegin(); // iterator to largest (reverse begin)
    ++it;                           // move to second largest
    return *it;
}

int main()
{
    // Sample Input 1
    vector<int> arr1 = {3, 5, 2, 5, 6, 6, 1};
    cout << "Output: " << secondLargest(arr1) << endl; // Expected 5

    // Sample Input 2
    vector<int> arr2 = {7, 7, 7};
    cout << "Output: " << secondLargest(arr2) << endl; // Expected -1

    return 0;
}
