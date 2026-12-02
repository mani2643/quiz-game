
const flashcards = [
  // SCIENCE
  { front: 'Which planet is known as the Red Planet?', back: 'Mars', options: ['Venus', 'Mars', 'Jupiter', 'Mercury'] },
  { front: 'What is the chemical formula of water?', back: 'H₂O', options: ['CO₂', 'O₂', 'H₂O', 'NaCl'] },
  { front: 'Which gas do plants absorb during photosynthesis?', back: 'Carbon dioxide', options: ['Oxygen', 'Nitrogen', 'Hydrogen', 'Carbon dioxide'] },
  { front: 'What is the hardest natural substance?', back: 'Diamond', options: ['Gold', 'Iron', 'Diamond', 'Quartz'] },
  { front: 'Which organ pumps blood throughout the human body?', back: 'Heart', options: ['Lungs', 'Brain', 'Liver', 'Heart'] },
  { front: 'What is the SI unit of force?', back: 'Newton', options: ['Joule', 'Newton', 'Watt', 'Pascal'] },
  { front: 'Which vitamin is produced when skin is exposed to sunlight?', back: 'Vitamin D', options: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'] },
  { front: 'What is the approximate speed of light in vacuum?', back: '300,000 km/s', options: ['150,000 km/s', '300,000 km/s', '500,000 km/s', '100,000 km/s'] },
  { front: 'Which part of a cell contains genetic material?', back: 'Nucleus', options: ['Cytoplasm', 'Cell membrane', 'Nucleus', 'Ribosome'] },
  { front: 'What is the pH value of pure water at 25°C?', back: '7', options: ['0', '5', '7', '14'] },

  // SPACE AND ASTRONOMY
  { front: 'Which is the largest planet in our solar system?', back: 'Jupiter', options: ['Saturn', 'Earth', 'Jupiter', 'Neptune'] },
  { front: 'Which planet is closest to the Sun?', back: 'Mercury', options: ['Venus', 'Mercury', 'Mars', 'Earth'] },
  { front: 'What is the name of our galaxy?', back: 'Milky Way', options: ['Andromeda', 'Milky Way', 'Whirlpool', 'Sombrero'] },
  { front: 'Which celestial body revolves around a planet?', back: 'Moon', options: ['Star', 'Galaxy', 'Moon', 'Asteroid'] },
  { front: 'Who was the first person to walk on the Moon?', back: 'Neil Armstrong', options: ['Yuri Gagarin', 'Buzz Aldrin', 'Neil Armstrong', 'Michael Collins'] },
  { front: 'Which planet is famous for its prominent rings?', back: 'Saturn', options: ['Mars', 'Saturn', 'Mercury', 'Venus'] },
  { front: 'What force keeps planets in orbit around the Sun?', back: 'Gravity', options: ['Magnetism', 'Friction', 'Gravity', 'Electricity'] },
  { front: 'What is the name of India first lunar mission?', back: 'Chandrayaan-1', options: ['Mangalyaan', 'Chandrayaan-1', 'Aditya-L1', 'INSAT-1'] },

  // TECHNOLOGY AND COMPUTERS
  { front: 'What does CPU stand for?', back: 'Central Processing Unit', options: ['Computer Personal Unit', 'Central Processing Unit', 'Central Program Utility', 'Control Processing User'] },
  { front: 'Which language is primarily used to structure web pages?', back: 'HTML', options: ['Python', 'Java', 'HTML', 'C++'] },
  { front: 'What does RAM stand for?', back: 'Random Access Memory', options: ['Read Access Memory', 'Random Access Memory', 'Run Application Memory', 'Rapid Action Module'] },
  { front: 'Which company developed the Windows operating system?', back: 'Microsoft', options: ['Apple', 'Google', 'IBM', 'Microsoft'] },
  { front: 'Which data structure follows FIFO?', back: 'Queue', options: ['Stack', 'Queue', 'Tree', 'Graph'] },
  { front: 'What does URL stand for?', back: 'Uniform Resource Locator', options: ['Universal Reference Link', 'Uniform Resource Locator', 'Unified Routing Language', 'User Resource Location'] },
  { front: 'Which language is known for its use in machine learning?', back: 'Python', options: ['HTML', 'CSS', 'Python', 'SQL'] },
  { front: 'Which number system uses only 0 and 1?', back: 'Binary', options: ['Decimal', 'Octal', 'Hexadecimal', 'Binary'] },
  { front: 'What does HTTP stand for?', back: 'Hypertext Transfer Protocol', options: ['Hypertext Transfer Protocol', 'High Transfer Text Process', 'Hyper Transfer Technology Program', 'Host Text Transfer Protocol'] },
  { front: 'Which company created the Java programming language?', back: 'Sun Microsystems', options: ['Microsoft', 'Sun Microsystems', 'Apple', 'Google'] },

  // MATHEMATICS
  { front: 'What is the square root of 144?', back: '12', options: ['10', '11', '12', '14'] },
  { front: 'What is the value of Pi approximately?', back: '3.14', options: ['2.14', '3.14', '4.13', '3.41'] },
  { front: 'How many degrees are there in a right angle?', back: '90°', options: ['45°', '60°', '90°', '180°'] },
  { front: 'What is 15% of 200?', back: '30', options: ['15', '20', '25', '30'] },
  { front: 'What is the next prime number after 7?', back: '11', options: ['9', '10', '11', '13'] },
  { front: 'What is the sum of angles in a triangle?', back: '180°', options: ['90°', '180°', '270°', '360°'] },
  { front: 'What is 2 raised to the power of 5?', back: '32', options: ['16', '25', '32', '64'] },
  { front: 'What is the derivative of x²?', back: '2x', options: ['x', '2x', 'x³', '2'] },

  // GEOGRAPHY
  { front: 'Which is the largest ocean on Earth?', back: 'Pacific Ocean', options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'] },
  { front: 'What is the capital of Japan?', back: 'Tokyo', options: ['Seoul', 'Beijing', 'Tokyo', 'Bangkok'] },
  { front: 'Which is the longest river in India?', back: 'Ganga', options: ['Yamuna', 'Godavari', 'Ganga', 'Krishna'] },
  { front: 'Which is the highest mountain in the world?', back: 'Mount Everest', options: ['K2', 'Kangchenjunga', 'Mount Everest', 'Makalu'] },
  { front: 'Which continent is known as the Dark Continent?', back: 'Africa', options: ['Asia', 'Africa', 'Europe', 'Australia'] },
  { front: 'What is the capital of Australia?', back: 'Canberra', options: ['Sydney', 'Melbourne', 'Perth', 'Canberra'] },
  { front: 'Which Indian state is famous for its backwaters?', back: 'Kerala', options: ['Goa', 'Kerala', 'Punjab', 'Gujarat'] },

  // HISTORY AND GENERAL KNOWLEDGE
  { front: 'Who is known as the Father of the Indian Constitution?', back: 'B. R. Ambedkar', options: ['Mahatma Gandhi', 'Jawaharlal Nehru', 'B. R. Ambedkar', 'Sardar Patel'] },
  { front: 'In which year did India gain independence?', back: '1947', options: ['1942', '1945', '1947', '1950'] },
  { front: 'Who invented the telephone?', back: 'Alexander Graham Bell', options: ['Thomas Edison', 'Alexander Graham Bell', 'Nikola Tesla', 'James Watt'] },
  { front: 'Which is the national animal of India?', back: 'Bengal Tiger', options: ['Lion', 'Elephant', 'Bengal Tiger', 'Leopard'] },
  { front: 'How many colours are there in a rainbow?', back: 'Seven', options: ['Five', 'Six', 'Seven', 'Eight'] },
  { front: 'Which Indian scientist is known as the Missile Man of India?', back: 'A. P. J. Abdul Kalam', options: ['C. V. Raman', 'Homi Bhabha', 'A. P. J. Abdul Kalam', 'Vikram Sarabhai'] }
];

export default flashcards;