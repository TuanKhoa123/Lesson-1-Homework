
// Bài 1: In ra chuỗi sử dụng Template Literals, kết hợp Function
export const productInfo = (name, price) => {
  // Sử dụng toLocaleString để thêm dấu phẩy phân cách hàng nghìn
  const formattedPrice = price.toLocaleString('en-US');
  return `Sản phẩm: ${name}, Giá: ${formattedPrice} VNĐ`;
};

// Bài 2: Viết hàm chào người dùng theo tên
export const greet = (name) => {
  return `Xin chào, ${name}!`;
};

// Bài 3: Tính tổng các số từ 1 đến n
export const sumUpTo = (n) => {
  // Công thức tổng cấp số cộng: n * (n + 1) / 2
  return n * (n + 1) / 2;
};

// Bài 4: Tính bình phương một số
export const square = (num) => {
  return num * num;
};

// Bài 5: Kiểm tra số chẵn hay lẻ
export const isEven = (num) => {
  return num % 2 === 0;
};

// Bài 6: Viết hàm trả về phần tử đầu tiên của mảng
export const firstElement = (arr) => {
  return arr[0];
};

// Bài 7: Sử dụng Rest Operator để tính tổng
export const sum = (...numbers) => {
  return numbers.reduce((acc, current) => acc + current, 0);
};

// Bài 8: Tách giá trị từ đối tượng (và in ra chuỗi theo format)
export const extractUserInfo = (user) => {
  const { name, age } = user; // Destructuring
  return `Name: ${name}, Age: ${age}`;
};

// Bài 9: In ra danh sách tên từ mảng đối tượng
export const listNames = (people) => {
  return people.map(person => person.name).join(', ');
};

// Bài 10: Tính độ dài chuỗi
export const stringLength = (str) => {
  return str.length;
};

// Bài 11: Chuyển đổi chuỗi thành chữ hoa
export const toUpperCase = (str) => {
  return str.toUpperCase();
};

// Bài 12: Chuyển đổi số sang dạng tiền tệ
export const formatCurrency = (amount) => {
  const formatted = amount.toLocaleString('en-US'); // Use 'en-US' for comma thousands separator
  return `${formatted} VNĐ`;
};

// Bài 13: Tính giá trị lớn nhất trong mảng
export const max = (arr) => {
  return Math.max(...arr);
};

// Bài 14: Viết hàm kiểm tra số nguyên tố
export const isPrime = (num) => {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
};

// Bài 15: In ra chuỗi n lần
export const repeatString = (str, n) => {
  const parts = Array(n).fill(str);
  return parts.join(' ');
};

// Bài 16: Tính tổng số lẻ trong mảng
export const sumOdd = (arr) => {
  return arr
    .filter(num => num % 2 !== 0) // Lọc các số lẻ
    .reduce((sum, num) => sum + num, 0); // Tính tổng
};

// Bài 17: Tính tổng các số lớn hơn n
export const sumGreaterThan = (arr, n) => {
  return arr
    .filter(num => num > n) // Lọc các số lớn hơn n
    .reduce((sum, num) => sum + num, 0); // Tính tổng
};

// Bài 18: Chuyển đổi ngày từ dạng YYYY-MM-DD sang DD/MM/YYYY
export const formatDate = (dateString) => {
  const parts = dateString.split('-'); // [YYYY, MM, DD]
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

// Bài 19: Lấy 3 phần tử đầu tiên trong mảng
export const firstThree = (arr) => {
  return arr.slice(0, 3);
};

// Bài 20: Kiểm tra xem chuỗi có chứa ký tự cụ thể hay không
export const containsChar = (str, char) => {
  return str.includes(char);
};

// Bài 21: Gộp hai mảng thành một
export const mergeArrays = (arr1, arr2) => {
  return [...arr1, ...arr2]; // Sử dụng Spread Operator
};

// Bài 22: Đếm số lần xuất hiện của một phần tử trong mảng
export const countOccurrences = (arr, element) => {
  return arr.filter(item => item === element).length;
};

// Bài 23: Lọc các số lẻ từ mảng
export const filterOdd = (arr) => {
  return arr.filter(num => num % 2 !== 0);
};

// Bài 24: Tìm các số lớn hơn một giá trị cho trước
export const greaterThan = (arr, value) => {
  return arr.filter(num => num > value);
};

// Bài 25: Tính giai thừa của một số
export const factorial = (n) => {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
};

// Bài 26: Tách riêng số chẵn và số lẻ trong mảng
export const separateEvenOdd = (arr) => {
  return arr.reduce((acc, num) => {
    if (num % 2 === 0) {
      acc.even.push(num);
    } else {
      acc.odd.push(num);
    }
    return acc;
  }, { even: [], odd: [] });
};

// Bài 27: Sắp xếp mảng tăng dần
export const sortAsc = (arr) => {
  return [...arr].sort((a, b) => a - b); // Tạo bản sao mảng và sắp xếp
};

// Bài 28: Tính tổng các số ở vị trí chẵn trong mảng (index 0, 2, 4...)
export const sumEvenIndex = (arr) => {
  return arr.reduce((sum, num, index) => {
    if (index % 2 === 0) {
      return sum + num;
    }
    return sum;
  }, 0);
};

// Bài 29: Tạo một mảng các số nhân với 2
export const multiplyByTwo = (arr) => {
  return arr.map(num => num * 2);
};

// Bài 30: Tạo một chuỗi từ mảng string
export const arrayToString = (arr) => {
  return arr.join('');
};