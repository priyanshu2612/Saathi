// Seekers get a friendly Indian first name plus 3 digits as their username (e.g. Aarav482).

const NAMES = ["Aarav", "Vivaan", "Aditya", "Arjun", "Rohan", "Kabir", "Ishaan", "Karan", "Rahul", "Nikhil", "Siddharth", "Varun", "Yash", "Dev", "Harsh", "Manav", "Tushar", "Ayaan", "Reyansh", "Krish", "Dhruv", "Rishi", "Aman", "Ankit", "Deepak", "Gaurav", "Sahil", "Vikram", "Akash", "Pranav", "Kunal", "Mohit", "Rajat", "Sumit", "Naveen", "Abhishek", "Tejas", "Lakshya", "Ritika", "Shreya", "Naina", "Pallavi", "Sakshi", "Nisha", "Komal", "Anjali", "Bhavna", "Kriti", "Muskan", "Palak", "Radhika", "Swati", "Trisha", "Vani", "Zoya", "Ira", "Anvi", "Myra"];

export function generateSeekerUsername(): string {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  return `${name}${Math.floor(100 + Math.random() * 900)}`;
}
