export const AGE_GROUPS = [
  { id: "elementary", label: "Elementary", ages: "8-10" },
  { id: "middle-school", label: "Middle School", ages: "11-13" },
  { id: "high-school", label: "High School", ages: "14-16" },
  { id: "adult", label: "Adult", ages: "17+" }
];

export const TOPIC_CATEGORIES = {
  "Science": ["Life Science", "Earth Science", "Physical Science", "Space"],
  "Social Studies": ["Geography", "History", "Civics", "Culture", "Economics"],
  "Technology": ["AI", "Robotics", "Innovation"],
  "Health": ["Body Systems", "Safety"]
};

export const articles = [

  // ===== ELEMENTARY (8-10) — APRIL 29, 2026 =====

  {
    id: 1,
    topic: "Technology",
    ageGroup: "elementary",
    title: "Robot Tutors Help Kids Read",
    suggestedTimer: 180,
    level: "Beginner",
    warmup: {
      predictionQuestions: ["Can a robot be a teacher?", "Do you like reading out loud?", "What can robots do for us?"]
    },
    content: `In schools across Japan, children have a new friend in the classroom. They are small, friendly robots! These robots act as tutors to help kids practice their reading. When a student reads a book out loud, the robot listens carefully.

If a child gets stuck on a difficult word, the robot gives a gentle hint. It doesn't get tired or grumpy. Scientists say that these robots help kids feel more confident. Because the robot is a machine, children don't feel shy when they make a mistake. It is an exciting new way to use technology to make learning fun and easy!`,
    vocabulary: [
      { word: "Classroom", pos: "noun", meaning: "A room in a school where lessons take place." },
      { word: "Tutors", pos: "noun", meaning: "People or machines that help someone learn a subject." },
      { word: "Practice", pos: "verb", meaning: "To do something many times to get better at it." },
      { word: "Gentle", pos: "adjective", meaning: "Kind and calm; not rough." },
      { word: "Confident", pos: "adjective", meaning: "Feeling sure about your own abilities." },
      { word: "Technology", pos: "noun", meaning: "The use of science to solve problems or make things." },
      { word: "Mistake", pos: "noun", meaning: "Something that is done incorrectly." },
      { word: "Grumpy", pos: "adjective", meaning: "In a bad mood or easily annoyed." }
    ],
    comprehensionContent: [
      { question: "What is the specific job of the small robots in Japanese classrooms?", answer: "The robots act as tutors to help children practice their reading by listening to them read out loud." },
      { question: "How does the robot help a student who is having trouble with a hard word?", answer: "The robot listens carefully and provides a kind and gentle hint to help the child say the word correctly." },
      { question: "Why do scientists believe that robots make children feel less shy about making mistakes?", answer: "Because robots are machines and not people, kids don't feel embarrassed when they get something wrong." }
    ],
    vocabQuiz: [
      { question: "We learn math and art in our __________.", answer: "classroom" },
      { question: "My parents hired __________ to help me with my English.", answer: "tutors" },
      { question: "It is okay to make a __________ when you are learning.", answer: "mistake" },
      { question: "New __________ like computers help us every day.", answer: "technology" },
      { question: "You should __________ your piano every day.", answer: "practice" },
      { question: "I feel __________ that I will pass the test.", answer: "confident" }
    ],
    vocabKey: ["classroom", "tutors", "mistake", "technology", "practice", "confident"],
    shortResponse: "If you had a robot tutor, what is one subject you would want it to help you with? Why?"
  },
  {
    id: 2,
    topic: "Science",
    ageGroup: "elementary",
    title: "Good News for Giant Pandas!",
    suggestedTimer: 180,
    level: "Beginner",
    warmup: {
      predictionQuestions: ["What do pandas eat?", "Where do pandas live?", "Why are they black and white?"]
    },
    content: `There is a very happy update today from the mountains of China. The number of giant pandas living in nature is growing! For a long time, pandas were in danger because their forests were disappearing. But now, the government and experts have worked hard to protect their homes.

Pandas love to eat bamboo, and they need a lot of space to roam. By planting more bamboo forests and creating safe parks, people have given the pandas a chance to have more babies. These beautiful black and white bears are now moving further away from extinction. It shows that when humans care for animals, we can save them!`,
    vocabulary: [
      { word: "Nature", pos: "noun", meaning: "The physical world, including plants and animals." },
      { word: "Forests", pos: "noun", meaning: "Large areas covered with trees and plants." },
      { word: "Protect", pos: "verb", meaning: "To keep someone or something safe from harm." },
      { word: "Bamboo", pos: "noun", meaning: "A tall tropical plant that pandas love to eat." },
      { word: "Roam", pos: "verb", meaning: "To move or travel around without a specific plan." },
      { word: "Extinction", pos: "noun", meaning: "When a type of animal no longer exists in the world." },
      { word: "Humans", pos: "noun", meaning: "People; men, women, and children." },
      { word: "Expert", pos: "noun", meaning: "A person who knows a lot about a subject." }
    ],
    comprehensionContent: [
      { question: "What is the main reason that giant pandas were in danger in the past?", answer: "They were in danger because the forests they lived in were disappearing, leaving them without homes." },
      { question: "What are two specific things that people have done to help the panda population grow?", answer: "People have planted more bamboo forests and created safe parks for the pandas to live in." },
      { question: "How does the passage describe the current status of pandas regarding 'extinction'?", answer: "The bears are moving further away from extinction, which means they are no longer as close to disappearing forever." }
    ],
    vocabQuiz: [
      { question: "Birds and tigers live in the __________.", answer: "nature" },
      { question: "We must __________ the ocean from plastic trash.", answer: "protect" },
      { question: "A panda's favorite food is __________.", answer: "bamboo" },
      { question: "The dinosaurs faced __________ a long time ago.", answer: "extinction" },
      { question: "There are many trees in the deep __________.", answer: "forests" },
      { question: "We must be kind to all __________.", answer: "humans" }
    ],
    vocabKey: ["nature", "protect", "bamboo", "extinction", "forests", "humans"],
    shortResponse: "Why is it important for us to protect animals that are in danger? What can we do to help?"
  },
  {
    id: 3,
    topic: "Science",
    ageGroup: "elementary",
    title: "A Garden in Space",
    suggestedTimer: 180,
    level: "Beginner",
    warmup: {
      predictionQuestions: ["Can plants grow without soil?", "What do astronauts eat?", "Is there sunlight in space?"]
    },
    content: `Astronauts on the International Space Station (ISS) had a special lunch today. They ate fresh salad that they grew themselves in space! Because there is no gravity, the plants grow inside a special machine called 'Veggie.' This machine uses red and blue LED lights instead of the sun.

Growing food in space is very important for the future. If humans want to travel to other planets like Mars, they will need to grow their own vegetables. It takes a long time to get to Mars, and they cannot bring enough food for the whole trip. The astronauts said the lettuce tasted crunchy and delicious!`,
    vocabulary: [
      { word: "Astronauts", pos: "noun", meaning: "People who are trained to travel in a spacecraft." },
      { word: "Gravity", pos: "noun", meaning: "The force that pulls objects toward the center of the earth." },
      { word: "Machine", pos: "noun", meaning: "A piece of equipment with moving parts that does a job." },
      { word: "Future", pos: "noun", meaning: "The time that is still to come." },
      { word: "Planets", pos: "noun", meaning: "Large round objects in space that move around a star." },
      { word: "Vegetables", pos: "noun", meaning: "Plants that are used as food." },
      { word: "Delicious", pos: "adjective", meaning: "Having a very pleasant taste." },
      { word: "Sunlight", pos: "noun", meaning: "The light that comes from the sun." }
    ],
    comprehensionContent: [
      { question: "Where exactly did the astronauts grow their fresh salad?", answer: "They grew the salad on the International Space Station using a special machine." },
      { question: "How does the 'Veggie' machine help plants grow when there is no sunlight available?", answer: "The machine uses red and blue LED lights to provide the light that the plants need to grow." },
      { question: "Why is being able to grow food in space necessary for a trip to the planet Mars?", answer: "The trip to Mars is very long, and astronauts cannot carry enough pre-packaged food for the entire journey." }
    ],
    vocabQuiz: [
      { question: "The __________ flew their rocket into space.", answer: "astronauts" },
      { question: "Earth is one of the eight __________ in our solar system.", answer: "planets" },
      { question: "I want to be a pilot in the __________.", answer: "future" },
      { question: "The chocolate cake was __________.", answer: "delicious" },
      { question: "On Earth, __________ pulls things down.", answer: "gravity" },
      { question: "Carrots and corn are healthy __________.", answer: "vegetables" }
    ],
    vocabKey: ["astronauts", "planets", "future", "delicious", "gravity", "vegetables"],
    shortResponse: "If you lived in space, what kind of food would you want to grow in your garden? Why?"
  },
  {
    id: 4,
    topic: "Science",
    ageGroup: "elementary",
    title: "The Ocean's Giant Vacuum Cleaner",
    suggestedTimer: 180,
    level: "Beginner",
    warmup: {
      predictionQuestions: ["How does plastic get into the ocean?", "What is a vacuum cleaner?", "Can we clean the whole sea?"]
    },
    content: `The ocean is a beautiful home for many animals, but it has a big problem: plastic trash. Today, a new invention is working to fix this. It is a giant floating barrier that acts like a vacuum cleaner for the sea! It floats on the water and uses the waves to catch plastic bottles and bags.

This machine is very smart. It moves slowly so that fish can swim under it and stay safe. Once the barrier is full of trash, a boat comes to pick it up and take it to land to be recycled. This project is helping to make the water clear and healthy for whales, turtles, and all the sea creatures.`,
    vocabulary: [
      { word: "Invention", pos: "noun", meaning: "Something that has been created for the first time." },
      { word: "Barrier", pos: "noun", meaning: "Something that blocks the way or separates two areas." },
      { word: "Floating", pos: "verb", meaning: "Staying on the surface of a liquid without sinking." },
      { word: "Recycled", pos: "verb", meaning: "Old materials that are processed to be used again." },
      { word: "Healthy", pos: "adjective", meaning: "In good physical condition; not sick." },
      { word: "Creatures", pos: "noun", meaning: "Any living things that can move around." },
      { word: "Vacuum", pos: "noun", meaning: "A space that is empty of matter; a tool that sucks up dirt." },
      { word: "Plastic", pos: "noun", meaning: "A light, strong material that can be made into many shapes." }
    ],
    comprehensionContent: [
      { question: "How does the new floating barrier manage to catch plastic trash in the ocean?", answer: "The barrier floats on the surface and uses the natural movement of the waves to pull in trash like bottles and bags." },
      { question: "What safety feature allows fish to remain unharmed while the machine is working?", answer: "The machine moves very slowly, which gives the fish enough time to swim safely underneath it." },
      { question: "What happens to the plastic trash after the barrier has collected it?", answer: "A boat picks up the trash from the barrier and takes it to the land so it can be recycled into new things." }
    ],
    vocabQuiz: [
      { question: "The telephone was a very important __________.", answer: "invention" },
      { question: "The boat was __________ on the quiet lake.", answer: "floating" },
      { question: "Large whales are amazing sea __________.", answer: "creatures" },
      { question: "Water and fruit help you stay __________.", answer: "healthy" },
      { question: "The tall __________ keeps people off the grass.", answer: "barrier" },
      { question: "Old cans can be __________ into new ones.", answer: "recycled" }
    ],
    vocabKey: ["invention", "floating", "creatures", "healthy", "barrier", "recycled"],
    shortResponse: "What are some ways we can stop plastic from getting into the ocean in the first place?"
  },
  {
    id: 5,
    topic: "Science",
    ageGroup: "elementary",
    title: "Small Fans, Big Power",
    suggestedTimer: 180,
    level: "Beginner",
    warmup: {
      predictionQuestions: ["Where does electricity come from?", "What happens when the wind blows?", "Have you seen a windmill?"]
    },
    content: `Imagine having a giant fan on your roof that makes electricity! Today, many families are starting to use small wind turbines to power their homes. These turbines look like tall poles with three spinning blades. When the wind blows, the blades turn and create clean energy for lights and TVs.

Wind power is great because it doesn't make the air dirty like coal or oil does. It is called 'renewable energy' because the wind will never run out! Some kids are even building tiny models of these fans in their science classes. By using the wind, we can help keep our world clean and bright.`,
    vocabulary: [
      { word: "Electricity", pos: "noun", meaning: "A form of energy that provides power for lights and machines." },
      { word: "Turbines", pos: "noun", meaning: "Machines that spin to create power." },
      { word: "Blades", pos: "noun", meaning: "The flat, wide parts of a fan or turbine that spin." },
      { word: "Energy", pos: "noun", meaning: "Power derived from physical or chemical resources." },
      { word: "Renewable", pos: "adjective", meaning: "A source of energy that is not depleted when used." },
      { word: "Models", pos: "noun", meaning: "Small versions of something large." },
      { word: "Science", pos: "noun", meaning: "The study of the natural world through experiments." },
      { word: "Spinning", pos: "verb", meaning: "Turning around and around very quickly." }
    ],
    comprehensionContent: [
      { question: "What do the spinning blades of a wind turbine do when the wind blows?", answer: "The blades turn around and around, which creates electricity to power things like lights and televisions." },
      { question: "Why is wind power much better for the environment than using coal or oil?", answer: "Wind power is clean and does not make the air dirty or polluted like traditional fuels do." },
      { question: "Why is wind called a 'renewable' source of energy?", answer: "It is called renewable because the wind is a natural force that will never run out or disappear." }
    ],
    vocabQuiz: [
      { question: "Computers need __________ to work.", answer: "electricity" },
      { question: "Wind and sun are types of __________ energy.", answer: "renewable" },
      { question: "We learned about plants in our __________ class.", answer: "science" },
      { question: "The wheel was __________ very fast.", answer: "spinning" },
      { question: "Giant __________ on the hill make power.", answer: "turbines" },
      { question: "We need lots of __________ to play soccer.", answer: "energy" }
    ],
    vocabKey: ["electricity", "renewable", "science", "spinning", "turbines", "energy"],
    shortResponse: "Besides wind, what are some other ways we can get energy from nature?"
  },
  {
    id: 6,
    topic: "Technology",
    ageGroup: "elementary",
    title: "Quiet and Clean School Buses",
    suggestedTimer: 180,
    level: "Beginner",
    warmup: {
      predictionQuestions: ["How do you get to school?", "Do buses make a lot of noise?", "What is an electric car?"]
    },
    content: `If you ride a bus to school, your ride might be getting an upgrade soon. Many cities are buying new electric school buses! Unlike regular buses, these ones don't use gas. They use big batteries, just like a giant cell phone. This means they are very quiet and don't puff out smelly black smoke.

Electric buses are much better for the health of children and the planet. Because they don't have a loud engine, the driver can hear the students more easily. This makes the ride safer and more peaceful. It is wonderful to see how new technology is making our daily school trips better for everyone!`,
    vocabulary: [
      { word: "Upgrade", pos: "noun", meaning: "An improvement to a newer or better version." },
      { word: "Electric", pos: "adjective", meaning: "Powered by or producing electricity." },
      { word: "Batteries", pos: "noun", meaning: "Containers that store electrical energy." },
      { word: "Engine", pos: "noun", meaning: "A machine that uses power to create motion." },
      { word: "Peaceful", pos: "adjective", meaning: "Quiet and calm; without trouble." },
      { word: "Wonderful", pos: "adjective", meaning: "Extremely good or pleasing." },
      { word: "Planet", pos: "noun", meaning: "The Earth; the world we live on." },
      { word: "Regular", pos: "adjective", meaning: "Normal or usual; not special." }
    ],
    comprehensionContent: [
      { question: "What is the main difference between a regular school bus and a new electric bus?", answer: "Regular buses use gas and have loud engines, while electric buses use batteries and are very quiet." },
      { question: "Why is it easier for a bus driver to hear the students on an electric bus?", answer: "Electric buses are very quiet because they do not have a loud gas engine making noise." },
      { question: "How does switching to electric buses help the health of the children and the Earth?", answer: "Electric buses do not produce smelly black smoke, which keeps the air clean for everyone on the planet." }
    ],
    vocabQuiz: [
      { question: "My phone ran out of power because of the __________.", answer: "batteries" },
      { question: "We must take care of our __________ Earth.", answer: "planet" },
      { question: "The library is a very __________ place to read.", answer: "peaceful" },
      { question: "The new park in our city is __________.", answer: "wonderful" },
      { question: "I got an __________ to a faster computer.", answer: "upgrade" },
      { question: "The bus __________ makes a loud sound.", answer: "engine" }
    ],
    vocabKey: ["batteries", "planet", "peaceful", "wonderful", "upgrade", "engine"],
    shortResponse: "Would you like to ride in an electric bus? Why or why not?"
  },

  // ===== MIDDLE SCHOOL (11-13) — APRIL 29, 2026 =====

  {
    id: 7,
    topic: "Economics",
    ageGroup: "middle-school",
    title: "Global Energy Crisis: Oil Hits $111 Per Barrel",
    suggestedTimer: 180,
    level: "Intermediate",
    warmup: {
      predictionQuestions: ["What factors influence the price of gas?", "How does an energy crisis affect a family budget?", "Why is oil traded globally?"]
    },
    content: `Today, April 29, 2026, the global economy is facing a major challenge as oil prices have surged to $111 per barrel. This is the highest price in several years, and it is causing concern for businesses and families everywhere. The primary reason for this 'price shock' is the ongoing blockade of the Strait of Hormuz in the Middle East, which has stopped many oil tankers from reaching their destinations.

When energy prices rise this quickly, it impacts almost everything we buy. Shipping companies have to charge more to deliver goods, which means the price of food and clothing often increases. This is known as inflation. Economists are closely watching the situation, hoping for a diplomatic solution that will reopen the waterway and bring prices back down to normal levels.`,
    vocabulary: [
      { word: "Economy", pos: "noun", meaning: "The system of how money and goods are produced and used." },
      { word: "Surged", pos: "verb", meaning: "Increased suddenly and powerfully." },
      { word: "Blockade", pos: "noun", meaning: "An act of sealing off a place to prevent goods from entering or leaving." },
      { word: "Tankers", pos: "noun", meaning: "Large ships designed to carry liquid, especially oil." },
      { word: "Inflation", pos: "noun", meaning: "A general increase in prices and fall in the purchasing value of money." },
      { word: "Diplomatic", pos: "adjective", meaning: "Relating to the management of international relations." },
      { word: "Waterway", pos: "noun", meaning: "A river, canal, or other route for travel by water." },
      { word: "Destinations", pos: "noun", meaning: "The places to which someone or something is going." },
      { word: "Petroleum", pos: "noun", meaning: "Liquid oil used for fuel." },
      { word: "Stability", pos: "noun", meaning: "The state of being stable." }
    ],
    comprehensionContent: [
      { question: "What is the primary geopolitical reason given for the sudden increase in global oil prices?", answer: "The price increase is primarily caused by a naval blockade of the Strait of Hormuz, which prevents oil ships from traveling." },
      { question: "Explain the relationship between rising energy costs and the price of everyday items like food.", answer: "When oil is expensive, shipping companies increase their delivery fees, causing the price of food and other goods to rise as well." },
      { question: "How does the passage define the economic term 'inflation' in the context of this energy crisis?", answer: "The text describes inflation as the general increase in the prices of goods that happens when costs like shipping and energy go up." }
    ],
    vocabQuiz: [
      { question: "The price of gold __________ overnight.", answer: "surged" },
      { question: "Large __________ carry oil across the ocean.", answer: "tankers" },
      { question: "High __________ means that my money buys fewer things.", answer: "inflation" },
      { question: "We need a __________ solution to stop the war.", answer: "diplomatic" },
      { question: "The world __________ is struggling right now.", answer: "economy" },
      { question: "The navy set up a __________ around the port.", answer: "blockade" }
    ],
    vocabKey: ["surged", "tankers", "inflation", "diplomatic", "economy", "blockade"],
    shortResponse: "How could a sudden increase in the price of gas change the way your family lives? Think about travel and shopping."
  },
  {
    id: 8,
    topic: "Economics",
    ageGroup: "middle-school",
    title: "The UAE Leaves OPEC: A Shift in Power",
    suggestedTimer: 180,
    level: "Intermediate",
    warmup: {
      predictionQuestions: ["What is OPEC?", "Why do countries join alliances?", "Can one country change the whole oil market?"]
    },
    content: `In a stunning move today, the United Arab Emirates (UAE) has announced it is leaving OPEC, the global organization of oil-exporting countries. For decades, the UAE has been a key member, working with other nations to control the supply and price of oil. However, leaders in the UAE now say they want more 'flexibility' to produce as much oil as they want to grow their own economy.

This decision has sent ripples through the global market. Without the UAE, OPEC will have less power to dictate prices. This could lead to more competition between countries, which might eventually bring oil prices down. However, it also creates uncertainty during a time of global energy instability. It marks a major shift in how power is shared in the Middle East and beyond.`,
    vocabulary: [
      { word: "Stunning", pos: "adjective", meaning: "Extremely impressive or surprising." },
      { word: "Organization", pos: "noun", meaning: "An organized body of people with a particular purpose." },
      { word: "Flexibility", pos: "noun", meaning: "The ability to change or be changed easily according to the situation." },
      { word: "Dictate", pos: "verb", meaning: "To control or decisively affect; to specify authoritatively." },
      { word: "Competition", pos: "noun", meaning: "The activity or condition of striving to be more successful than others." },
      { word: "Uncertainty", pos: "noun", meaning: "The state of being unsure or not knowing what will happen." },
      { word: "Instability", pos: "noun", meaning: "The state of being unstable; lack of stability." },
      { word: "Alliance", pos: "noun", meaning: "A union or association formed for mutual benefit." },
      { word: "Market", pos: "noun", meaning: "The area where goods are sold." },
      { word: "Reserves", pos: "noun", meaning: "Supplies of oil." }
    ],
    comprehensionContent: [
      { question: "What is the primary reason the UAE gave for its decision to withdraw from the OPEC organization?", answer: "The UAE wants more 'flexibility' so it can produce more oil and grow its own economy without following OPEC's rules." },
      { question: "How might the departure of the UAE affect the power that OPEC has over global oil prices?", answer: "Without the UAE, the organization will have less control and authority to set or 'dictate' the prices of oil around the world." },
      { question: "What is one potential positive outcome and one potential negative outcome of this decision mentioned in the text?", answer: "A positive outcome is that more competition might lower prices, while a negative outcome is the increase in global economic uncertainty." }
    ],
    vocabQuiz: [
      { question: "The news of the discovery was truly __________.", answer: "stunning" },
      { question: "I like having the __________ to choose my own classes.", answer: "flexibility" },
      { question: "There is a lot of __________ about the future of the company.", answer: "uncertainty" },
      { question: "The two countries formed an __________ to protect each other.", answer: "alliance" },
      { question: "The school is a large __________.", answer: "organization" },
      { question: "Too much __________ can hurt small businesses.", answer: "competition" }
    ],
    vocabKey: ["stunning", "flexibility", "uncertainty", "alliance", "organization", "competition"],
    shortResponse: "Is it better for countries to work in a group (like OPEC) or to act alone? What are the pros and cons?"
  },
  {
    id: 9,
    topic: "Technology",
    ageGroup: "middle-school",
    title: "The AI Grading Debate in Schools",
    suggestedTimer: 180,
    level: "Intermediate",
    warmup: {
      predictionQuestions: ["Would you like a computer to grade your essay?", "Can AI understand creativity?", "How can AI save a teacher's time?"]
    },
    content: `As Artificial Intelligence (AI) becomes more advanced, schools are debating a controversial new topic: should AI grade student essays? Today, several school districts announced they are testing software that can read a student's writing and provide a grade in seconds. Supporters argue that this saves teachers hours of work, allowing them to spend more time helping students in person.

However, many parents and students are worried. They argue that a machine cannot truly understand a student's perspective or creativity. There is also a fear that the AI might be biased or make mistakes that a human teacher would catch. As the technology continues to spread, education leaders are searching for a balance between using modern tools and maintaining a human connection in the classroom.`,
    vocabulary: [
      { word: "Debating", pos: "verb", meaning: "Discussing a subject in a formal way with different opinions." },
      { word: "Controversial", pos: "adjective", meaning: "Likely to give rise to public disagreement." },
      { word: "Software", pos: "noun", meaning: "The programs and other operating information used by a computer." },
      { word: "Supporters", pos: "noun", meaning: "People who approve of and encourage a specific plan or idea." },
      { word: "Perspective", pos: "noun", meaning: "A particular attitude toward or way of regarding something; a point of view." },
      { word: "Biased", pos: "adjective", meaning: "Unfairly showing favoritism for or against something." },
      { word: "Maintaining", pos: "verb", meaning: "Causing or enabling something to continue." },
      { word: "Connection", pos: "noun", meaning: "A relationship in which a person or thing is linked or associated with something else." },
      { word: "Innovation", pos: "noun", meaning: "A new method or idea." },
      { word: "Ethics", pos: "noun", meaning: "Moral principles." }
    ],
    comprehensionContent: [
      { question: "What is the primary advantage that supporters see in using AI to grade student essays?", answer: "Supporters believe AI can save teachers a lot of time, which they can then use to help their students directly." },
      { question: "According to the passage, what is one major concern that parents have about machine-based grading?", answer: "Parents worry that machines cannot understand human creativity or a student's unique point of view." },
      { question: "What goal are education leaders currently trying to achieve regarding the use of AI in schools?", answer: "They are trying to find a way to use modern AI tools while still keeping the important human connection between teachers and students." }
    ],
    vocabQuiz: [
      { question: "The city council is __________ a new law about bikes.", answer: "debating" },
      { question: "The new video game __________ was very expensive.", answer: "software" },
      { question: "The judge must be fair and not __________.", answer: "biased" },
      { question: "The company focuses on tech __________.", answer: "innovation" },
      { question: "The new movie is very __________.", answer: "controversial" },
      { question: "You should look at the problem from my __________.", answer: "perspective" }
    ],
    vocabKey: ["debating", "software", "biased", "innovation", "controversial", "perspective"],
    shortResponse: "If a computer gave you a bad grade, how would you feel compared to if a teacher gave you that same grade? Why?"
  },
  {
    id: 10,
    topic: "Science",
    ageGroup: "middle-school",
    title: "New Hope for the Great Barrier Reef",
    suggestedTimer: 180,
    level: "Intermediate",
    warmup: {
      predictionQuestions: ["What is a coral reef?", "Why is the ocean getting warmer?", "How can scientists plant coral?"]
    },
    content: `Scientists in Australia have shared some encouraging news today about the Great Barrier Reef. After years of damage from rising ocean temperatures, new coral growth has been discovered in several areas. This 'recovery' is happening thanks to a massive project where experts 'plant' tiny pieces of healthy coral on the ocean floor to help the reef rebuild itself.

The Great Barrier Reef is home to thousands of species of fish and sea turtles. Protecting it is vital for the health of our entire planet. While the reef is still fragile, today's update shows that nature can be resilient if we give it the right help. Scientists warn that we must still work hard to stop climate change to ensure the reef stays healthy for the next generation.`,
    vocabulary: [
      { word: "Encouraging", pos: "adjective", meaning: "Giving hope or confidence." },
      { word: "Recovery", pos: "noun", meaning: "A return to a normal state of health, mind, or strength." },
      { word: "Species", pos: "noun", meaning: "A group of living organisms consisting of similar individuals." },
      { word: "Vital", pos: "adjective", meaning: "Absolutely necessary or important; essential." },
      { word: "Fragile", pos: "adjective", meaning: "Easily broken or damaged." },
      { word: "Resilient", pos: "adjective", meaning: "Able to withstand or recover quickly from difficult conditions." },
      { word: "Generation", pos: "noun", meaning: "All of the people born and living at about the same time." },
      { word: "Ecosystem", pos: "noun", meaning: "A biological community." },
      { word: "Bleaching", pos: "noun", meaning: "When coral turns white due to heat." },
      { word: "Conservation", pos: "noun", meaning: "The protection of nature." }
    ],
    comprehensionContent: [
      { question: "What specific method are scientists using to help the Great Barrier Reef rebuild itself?", answer: "Experts are 'planting' small pieces of healthy coral on the ocean floor to encourage new growth." },
      { question: "Why is the health of the Great Barrier Reef considered so important for the rest of the world?", answer: "The reef is home to thousands of different animal species and is essential for the overall health of the planet's environment." },
      { question: "Despite the good news, what do scientists say is still necessary to protect the reef in the long term?", answer: "Scientists warn that we must continue to fight climate change to make sure the reef stays healthy for people in the future." }
    ],
    vocabQuiz: [
      { question: "The doctor gave me __________ news about my health.", answer: "encouraging" },
      { question: "Water is __________ for all living things.", answer: "vital" },
      { question: "The glass vase was very __________.", answer: "fragile" },
      { question: "She was __________ and never gave up after her accident.", answer: "resilient" },
      { question: "The patient made a full __________.", answer: "recovery" },
      { question: "There are many rare __________ of birds in the park.", answer: "species" }
    ],
    vocabKey: ["encouraging", "vital", "fragile", "resilient", "recovery", "species"],
    shortResponse: "If you were a scientist, what kind of invention would you create to help clean or protect the ocean?"
  },
  {
    id: 11,
    topic: "Technology",
    ageGroup: "middle-school",
    title: "The Rise of Drone Deliveries",
    suggestedTimer: 180,
    level: "Intermediate",
    warmup: {
      predictionQuestions: ["Have you ever seen a drone?", "What are the benefits of air delivery?", "Can a drone carry a heavy box?"]
    },
    content: `In some cities, you might soon hear a humming sound above your house. Today, major companies are starting to use autonomous drones to deliver packages directly to customers' doors. These small, flying robots can carry items like medicine or groceries in just a few minutes, avoiding the traffic and pollution of traditional delivery trucks.

However, there are still some challenges to solve. Experts are working on new rules to make sure drones don't crash into each other or birds. There is also a concern about privacy, as some people don't like the idea of cameras flying near their windows. Despite these worries, drone delivery is expected to become a normal part of life by the end of the year, changing how we shop and receive goods.`,
    vocabulary: [
      { word: "Autonomous", pos: "adjective", meaning: "Acting independently or having the freedom to do so." },
      { word: "Groceries", pos: "noun", meaning: "Items of food in a grocery store." },
      { word: "Traditional", pos: "adjective", meaning: "Existing in or as part of a long-established custom or belief." },
      { word: "Challenges", pos: "noun", meaning: "Tasks or situations that test someone's abilities." },
      { word: "Privacy", pos: "noun", meaning: "The state or condition of being free from being observed." },
      { word: "Normal", pos: "adjective", meaning: "Conforming to a standard; usual." },
      { word: "Automation", pos: "noun", meaning: "The use of automatic equipment." },
      { word: "Efficiency", pos: "noun", meaning: "Working in a well-organized way." },
      { word: "Regulation", pos: "noun", meaning: "A rule made by authority." },
      { word: "Logistics", pos: "noun", meaning: "The organization of complex operations." }
    ],
    comprehensionContent: [
      { question: "What are two advantages of using drones for delivery instead of using traditional trucks?", answer: "Drones can deliver items much faster and they help to reduce traffic and air pollution in cities." },
      { question: "What are the specific safety concerns that experts are trying to address with new rules for drones?", answer: "Experts want to create rules to ensure that drones do not collide with each other or with birds while they are flying." },
      { question: "Why are some people worried about the cameras that are attached to delivery drones?", answer: "People are concerned about their privacy and do not want cameras flying near their homes or windows." }
    ],
    vocabQuiz: [
      { question: "An __________ car can drive itself without a human.", answer: "autonomous" },
      { question: "We need to buy __________ like milk and bread.", answer: "groceries" },
      { question: "Everyone deserves to have some __________ in their own home.", answer: "privacy" },
      { question: "It is __________ to feel nervous before a big test.", answer: "normal" },
      { question: "My family has many __________ holiday plans.", answer: "traditional" },
      { question: "Life is full of difficult __________.", answer: "challenges" }
    ],
    vocabKey: ["autonomous", "groceries", "privacy", "normal", "traditional", "challenges"],
    shortResponse: "Do you think drone deliveries are a good idea? What is one thing that could go wrong with air delivery?"
  },
  {
    id: 12,
    topic: "Culture",
    ageGroup: "middle-school",
    title: "Video Games Join the Olympics",
    suggestedTimer: 180,
    level: "Intermediate",
    warmup: {
      predictionQuestions: ["Are video games a sport?", "What makes an Olympic athlete?", "Do you like watching e-sports?"]
    },
    content: `Today, the International Olympic Committee announced a historic decision: competitive video games, or 'e-sports,' will be part of a new Olympic event. While players won't be running or jumping on a track, they will be competing in games that require incredible focus, speed, and teamwork. This move is intended to attract a younger audience to the Olympic Games.

Some traditional sports fans disagree, arguing that gaming is not a physical activity. However, professional gamers train for many hours every day and have coaches just like traditional athletes. The first 'Olympic e-sports' will take place next year, and millions of people around the world are expected to watch. It is a major milestone for the gaming community, showing that gaming is now a respected global competition.`,
    vocabulary: [
      { word: "Committee", pos: "noun", meaning: "A group of people appointed for a specific function." },
      { word: "Competitive", pos: "adjective", meaning: "Relating to or characterized by competition." },
      { word: "Intended", pos: "verb", meaning: "Planned or meant to happen." },
      { word: "Audience", pos: "noun", meaning: "The assembled spectators or listeners at a public event." },
      { word: "Physical", pos: "adjective", meaning: "Relating to the body as opposed to the mind." },
      { word: "Professional", pos: "adjective", meaning: "Relating to or connected with a profession; doing something as a job." },
      { word: "Milestone", pos: "noun", meaning: "An action or event marking a significant change or stage." },
      { word: "Respected", pos: "adjective", meaning: "Admired by many people for good qualities or achievements." },
      { word: "Inclusion", pos: "noun", meaning: "The act of including." },
      { word: "Diversity", pos: "noun", meaning: "The state of being diverse." }
    ],
    comprehensionContent: [
      { question: "What is the primary reason given by the Olympic Committee for adding e-sports to their events?", answer: "The Committee wants to attract younger people to watch and participate in the Olympic Games." },
      { question: "What are some of the skills that gamers must use to compete at a high level in e-sports?", answer: "Gamers need to have very high levels of focus, fast reaction speeds, and the ability to work well as a team." },
      { question: "Why do some people believe that video games should not be considered a sport in the Olympics?", answer: "Some fans argue that a sport should be a physical activity, and they don't think gaming counts as physical exercise." }
    ],
    vocabQuiz: [
      { question: "The school __________ will decide on the new rules.", answer: "committee" },
      { question: "I am very __________ and I always want to win.", answer: "competitive" },
      { question: "Running is a __________ activity that makes you tired.", answer: "physical" },
      { question: "Graduating from school is a major __________.", answer: "milestone" },
      { question: "The band played for a large __________.", answer: "audience" },
      { question: "He wants to be a __________ gamer.", answer: "professional" }
    ],
    vocabKey: ["committee", "competitive", "physical", "milestone", "audience", "professional"],
    shortResponse: "In your opinion, what makes something a 'sport'? Can a game that doesn't involve running still be a sport?"
  },

  // ===== HIGH SCHOOL (14-16) — APRIL 29, 2026 =====

  {
    id: 13,
    topic: "Civics",
    ageGroup: "high-school",
    title: "Tensions Rise at the Strait of Hormuz",
    suggestedTimer: 180,
    level: "Advanced",
    warmup: {
      predictionQuestions: ["Why is the Strait of Hormuz a 'choke point'?", "How do blockades affect global trade?", "What is the role of the UN in a crisis?"]
    },
    content: `The Strait of Hormuz, a critical 21-mile-wide waterway in the Middle East, is currently the focal point of an intense global crisis. As of today, April 29, 2026, a naval blockade has severely restricted the transit of oil tankers, causing global fuel prices to skyrocket. Iran has offered to unblock the passage, but only if the U.S. lifts its severe naval restrictions and agrees to end the ongoing war.

This situation represents a classic 'geopolitical standoff.' The Strait carries nearly 20% of the world's petroleum, meaning any prolonged closure could cripple the global economy. U.S. officials are currently reviewing the proposal, but the administration remains skeptical. The international community is calling for a diplomatic solution to avoid a catastrophic energy shock that could trigger a global recession.`,
    vocabulary: [
      { word: "Blockade", pos: "noun", meaning: "An act of sealing off a place to prevent goods from entering or leaving." },
      { word: "Transit", pos: "noun", meaning: "The carrying of people or goods from one place to another." },
      { word: "Petroleum", pos: "noun", meaning: "Liquid mixture of hydrocarbons extracted and refined into fuel." },
      { word: "Geopolitical", pos: "adjective", meaning: "Relating to politics influenced by geographical factors." },
      { word: "Skeptical", pos: "adjective", meaning: "Not easily convinced; having doubts or reservations." },
      { word: "Catastrophic", pos: "adjective", meaning: "Involving or causing sudden great damage or suffering." },
      { word: "Recession", pos: "noun", meaning: "A period of temporary economic decline." },
      { word: "Skyrocket", pos: "verb", meaning: "To increase very rapidly." },
      { word: "Cripple", pos: "verb", meaning: "To cause severe damage." },
      { word: "Waterway", pos: "noun", meaning: "A route for travel by water." }
    ],
    comprehensionContent: [
      { question: "Analyze why the Strait of Hormuz is considered the world's most important 'choke point' for energy.", answer: "The Strait is very narrow (only 21 miles wide) but carries 20% of the world's oil, meaning a closure there can disrupt the entire global economy." },
      { question: "What are the specific conditions Iran has set in exchange for reopening the critical waterway?", answer: "Iran has demanded that the United States lift its naval blockade and agree to a formal end to the current war in the region." },
      { question: "What is the 'catastrophic' risk mentioned if a diplomatic solution is not reached quickly?", answer: "The text warns of an energy shock so severe that it could cause a global economic recession and widespread financial damage." }
    ],
    vocabQuiz: [
      { question: "The price of oil began to __________.", answer: "skyrocket" },
      { question: "Gasoline is made from __________.", answer: "petroleum" },
      { question: "I am __________ that the new plan will work.", answer: "skeptical" },
      { question: "The earthquake caused __________ damage to the city.", answer: "catastrophic" },
      { question: "The navy set up a __________ around the island.", answer: "blockade" },
      { question: "High gas prices might cause a __________.", answer: "recession" }
    ],
    vocabKey: ["skyrocket", "petroleum", "skeptical", "catastrophic", "blockade", "recession"],
    shortResponse: "Should international waters be policed by individual nations or a global organization? Discuss the impact on world stability."
  },
  {
    id: 14,
    topic: "Technology",
    ageGroup: "high-school",
    title: "Musk vs. OpenAI: The Battle for AI's Soul",
    suggestedTimer: 180,
    level: "Advanced",
    warmup: {
      predictionQuestions: ["Can a non-profit become a for-profit?", "Who should control AI?", "What are the ethical risks of powerful AI?"]
    },
    content: `The high-profile trial between Elon Musk and OpenAI began its first full day of testimony today. Musk, an original co-founder of the organization, alleges that the company has betrayed its founding mission to develop AI for the benefit of humanity. He argues that OpenAI has become a 'closed-source' subsidiary of Microsoft, focused on maximizing profits rather than transparency.

OpenAI's leadership denies these claims, stating that the massive costs of building advanced AI models necessitated a shift in their financial structure. They argue that Musk's lawsuit is a distraction from the company's technical achievements. This case is being watched by legal experts and tech analysts alike, as it raises fundamental questions about who should own and control the most powerful technology in human history.`,
    vocabulary: [
      { word: "Testimony", pos: "noun", meaning: "A formal written or spoken statement given in a court of law." },
      { word: "Alleges", pos: "verb", meaning: "Claims that someone has done something wrong without proof." },
      { word: "Subsidiary", pos: "noun", meaning: "A company controlled by a holding company." },
      { word: "Maximizing", pos: "verb", meaning: "Making as large or great as possible." },
      { word: "Transparency", pos: "noun", meaning: "The quality of being open and honest." },
      { word: "Necessitated", pos: "verb", meaning: "Made something necessary." },
      { word: "Structure", pos: "noun", meaning: "The arrangement of parts." },
      { word: "Achievements", pos: "noun", meaning: "Things done successfully." },
      { word: "Non-profit", pos: "adjective", meaning: "Not focused on making money." },
      { word: "Lawsuit", pos: "noun", meaning: "A legal case." }
    ],
    comprehensionContent: [
      { question: "In his testimony, what specific 'betrayal' is Elon Musk accusing the OpenAI leadership of committing?", answer: "Musk alleges that the company abandoned its original mission to help humanity and instead became a profit-focused partner of Microsoft." },
      { question: "What reason does OpenAI provide to justify the change in their financial and organizational structure?", answer: "The company argues that the extreme costs of developing next-generation AI required them to seek more funding and change how they make money." },
      { question: "Beyond the individual people involved, what is the broader philosophical question raised by this legal case?", answer: "The case asks whether the world's most powerful technologies should be controlled by private companies for profit or remain open to the public." }
    ],
    vocabQuiz: [
      { question: "The witness gave her __________ in court today.", answer: "testimony" },
      { question: "Winning the award was one of her greatest __________.", answer: "achievements" },
      { question: "We need more __________ in how the government spends money.", answer: "transparency" },
      { question: "The high costs __________ a change in price.", answer: "necessitated" },
      { question: "The lawyer __________ that the theft was planned.", answer: "alleges" },
      { question: "This store is a __________ of a larger company.", answer: "subsidiary" }
    ],
    vocabKey: ["testimony", "achievements", "transparency", "necessitated", "alleges", "subsidiary"],
    shortResponse: "Should artificial intelligence be 'open-source' (free for everyone) or 'closed-source' (controlled by companies)? Explain your view."
  },
  {
    id: 15,
    topic: "Science",
    ageGroup: "high-school",
    title: "The Carbon Removal Controversy",
    suggestedTimer: 180,
    level: "Advanced",
    warmup: {
      predictionQuestions: ["What is carbon removal?", "Can technology suck CO2 out of the air?", "Should we focus on technology or reducing emissions?"]
    },
    content: `A new report published today by Carbon Market Watch has sparked a heated debate across Europe regarding climate policy. The report criticizes several governments for being overly reliant on 'carbon removal' technologies rather than making direct cuts to greenhouse gas emissions. These technologies aim to capture CO2 from the atmosphere and store it underground.

Critics argue that carbon removal is an expensive and unproven 'distraction' that allows companies to continue burning fossil fuels. They warn that relying on these 'technical fixes' could cause the world to miss its 2040 climate targets. However, some scientists maintain that carbon removal is a necessary tool to address the emissions that are the hardest to eliminate. The controversy highlights the growing tension between rapid industrial change and technological optimism.`,
    vocabulary: [
      { word: "Controversy", pos: "noun", meaning: "Prolonged public disagreement." },
      { word: "Greenhouse", pos: "noun", meaning: "Relating to gas that traps heat." },
      { word: "Atmosphere", pos: "noun", meaning: "The gases surrounding the earth." },
      { word: "Distraction", pos: "noun", meaning: "A thing that prevents full attention." },
      { word: "Optimism", pos: "noun", meaning: "Hopefulness about the future." },
      { word: "Eliminate", pos: "verb", meaning: "Completely remove." },
      { word: "Reliant", pos: "adjective", meaning: "Dependent on something." },
      { word: "Capture", pos: "verb", meaning: "To catch or trap." },
      { word: "Policy", pos: "noun", meaning: "A course of action." },
      { word: "Emission", pos: "noun", meaning: "The release of gas." }
    ],
    comprehensionContent: [
      { question: "According to the new report, what is the primary criticism directed at European governments' climate strategies?", answer: "The report argues that governments are depending too much on carbon removal technology instead of actually reducing the amount of pollution they create." },
      { question: "Why do some environmentalists view carbon removal technology as a 'distraction'?", answer: "They fear it gives companies an excuse to keep using fossil fuels because they can claim they will just 'catch' the carbon later." },
      { question: "What is the counter-argument provided by scientists who support the use of carbon removal?", answer: "These scientists believe that some types of pollution are so difficult to stop that we need removal technology as a last-resort tool." }
    ],
    vocabQuiz: [
      { question: "There is a big __________ about the new school rules.", answer: "controversy" },
      { question: "Smoke and gas can damage the Earth's __________.", answer: "atmosphere" },
      { question: "We need to __________ all plastic from our beaches.", answer: "eliminate" },
      { question: "He has a lot of __________ and always expects the best.", answer: "optimism" },
      { question: "Methane is a dangerous __________ gas.", answer: "greenhouse" },
      { question: "Loud music can be a __________ when you study.", answer: "distraction" }
    ],
    vocabKey: ["controversy", "atmosphere", "eliminate", "optimism", "greenhouse", "distraction"],
    shortResponse: "Is it better to invest in new technology to fix climate change, or to change the way we live to produce less carbon? Discuss."
  },
  {
    id: 16,
    topic: "Technology",
    ageGroup: "high-school",
    title: "720Hz: Pushing the Limits of Human Sight",
    suggestedTimer: 180,
    level: "Advanced",
    warmup: {
      predictionQuestions: ["What is a refresh rate?", "How fast can the human eye see?", "Why do gamers want faster screens?"]
    },
    content: `LG Display's new 27-inch gaming OLED panel was named 'Display of the Year' today, boasting an industry-leading 720Hz refresh rate. This means the screen updates its image 720 times every single second, providing motion clarity that was previously thought to be impossible. This technological leap is aimed at professional e-sports athletes, where even a millisecond of delay can mean the difference between winning and losing.

However, the announcement has sparked a scientific debate: can the human eye actually perceive such high speeds? Most people are comfortable with 60Hz or 120Hz screens. While some argue that 720Hz is purely a marketing gimmick, others claim that it significantly reduces eye strain and makes fast-paced movement feel more natural. As hardware continues to evolve, we are approaching the 'biological limit' of human perception.`,
    vocabulary: [
      { word: "Industry-leading", pos: "adjective", meaning: "Being the best in a sector." },
      { word: "Leap", pos: "noun", meaning: "A sudden and large increase." },
      { word: "Delay", pos: "noun", meaning: "Time by which something is late." },
      { word: "Perceive", pos: "verb", meaning: "To become aware of something through the senses." },
      { word: "Gimmick", pos: "noun", meaning: "A trick to attract attention." },
      { word: "Perception", pos: "noun", meaning: "The ability to see, hear, or become aware of something." },
      { word: "Evolve", pos: "verb", meaning: "To develop gradually." },
      { word: "Biological", pos: "adjective", meaning: "Relating to living things." },
      { word: "Hardware", pos: "noun", meaning: "Physical computer parts." },
      { word: "Clarity", pos: "noun", meaning: "The quality of being clear." }
    ],
    comprehensionContent: [
      { question: "What specific technical achievement earned the LG panel the 'Display of the Year' award today?", answer: "The panel was honored for its 720Hz refresh rate, which updates the image 720 times per second, more than any other screen." },
      { question: "Why is a high refresh rate considered a critical advantage for professional e-sports athletes?", answer: "At high levels of competition, a tiny delay can cause a loss, so athletes need the fastest possible screen to react in real-time." },
      { question: "What is the core of the scientific disagreement regarding the new 720Hz technology?", answer: "Experts disagree on whether the human eye and brain are actually capable of seeing the difference at such high speeds." }
    ],
    vocabQuiz: [
      { question: "I could not __________ the change in the photo.", answer: "perceive" },
      { question: "The 10-second __________ made the video hard to watch.", answer: "delay" },
      { question: "Our taste and sight are parts of human __________.", answer: "perception" },
      { question: "Technology will __________ to become even faster.", answer: "evolve" },
      { question: "The discovery was a huge __________ for science.", answer: "leap" },
      { question: "All __________ systems need water to survive.", answer: "biological" }
    ],
    vocabKey: ["perceive", "delay", "perception", "evolve", "leap", "biological"],
    shortResponse: "Should companies keep making technology faster if humans can no longer tell the difference? Why or why not?"
  },
  {
    id: 17,
    topic: "Economics",
    ageGroup: "high-school",
    title: "Global Military Expenditure Hits Record $2.9 Trillion",
    suggestedTimer: 180,
    level: "Advanced",
    warmup: {
      predictionQuestions: ["Why are countries spending more on defense?", "How does military spending affect social programs?", "What is a 'deterrent'?"]
    },
    content: `A comprehensive new report reveals that global military spending reached a staggering $2.88 trillion in 2025, and that number is expected to grow in 2026. This surge is driven by the ongoing conflicts in the Middle East and Eastern Europe, as well as rising tensions in Asia. Nations across the globe are prioritizing defense budgets to modernize their equipment and expand their naval forces.

Economists warn that this 'arms race' has a hidden cost. When governments spend trillions on weapons, there is less money available for education, healthcare, and climate change initiatives. This is often referred to as the 'guns vs. butter' debate. While military leaders argue that a strong defense is a necessary deterrent to prevent wider wars, critics fear that the massive accumulation of weapons actually makes the world more dangerous.`,
    vocabulary: [
      { word: "Expenditure", pos: "noun", meaning: "The action of spending funds." },
      { word: "Staggering", pos: "adjective", meaning: "Deeply shocking; astonishing." },
      { word: "Prioritizing", pos: "verb", meaning: "Treating something as more important." },
      { word: "Modernize", pos: "verb", meaning: "To adapt something to modern needs." },
      { word: "Initiatives", pos: "noun", meaning: "Strategies intended to improve a situation." },
      { word: "Deterrent", pos: "noun", meaning: "A thing that discourages someone." },
      { word: "Accumulation", pos: "noun", meaning: "Gradual gathering of something." },
      { word: "Comprehensive", pos: "adjective", meaning: "Complete; including nearly all elements." },
      { word: "Budget", pos: "noun", meaning: "A financial plan." },
      { word: "Conflict", pos: "noun", meaning: "A serious disagreement." }
    ],
    comprehensionContent: [
      { question: "According to the report, what are the two main drivers of the record-breaking global military spending?", answer: "The spending is driven by the major conflicts currently happening in the Middle East and Europe, along with growing tensions in Asia." },
      { question: "Explain the 'guns vs. butter' economic debate mentioned in the passage.", answer: "This debate is about the difficult choice governments must make between spending money on military defense ('guns') or on social needs like healthcare ('butter')." },
      { question: "What is the primary argument used by military leaders to justify these massive defense budgets?", answer: "Leaders argue that having a very strong military acts as a 'deterrent,' which means it scares other countries away from starting a war." }
    ],
    vocabQuiz: [
      { question: "The company's total __________ on research was $1 million.", answer: "expenditure" },
      { question: "The height of the mountain was __________.", answer: "staggering" },
      { question: "The fence is a __________ to keep animals out of the yard.", answer: "deterrent" },
      { question: "The __________ of snow made it hard to open the door.", answer: "accumulation" },
      { question: "We need to __________ our old school building.", answer: "modernize" },
      { question: "The city has several new green __________.", answer: "initiatives" }
    ],
    vocabKey: ["expenditure", "staggering", "deterrent", "accumulation", "modernize", "initiatives"],
    shortResponse: "Do you think a country is safer when it has more weapons, or when it spends that money on its people? Explain your reasoning."
  },
  {
    id: 18,
    topic: "Economics",
    ageGroup: "high-school",
    title: "India and New Zealand: A New Era of Trade",
    suggestedTimer: 180,
    level: "Advanced",
    warmup: {
      predictionQuestions: ["How do trade deals affect prices?", "What can India and New Zealand offer each other?", "What is a 'bilateral' agreement?"]
    },
    content: `India and New Zealand signed a historic Free Trade Agreement (FTA) today, April 29, 2026, marking a significant milestone in bilateral relations. The agreement, which was over a decade in the making, aims to drastically reduce tariffs on a wide variety of goods. This includes New Zealand's famous dairy and fruit exports, as well as India's booming pharmaceutical and software services.

For India, the deal provides easier visa access for its skilled professionals, allowing tech workers to move more freely between the two nations. For New Zealand, it provides much-needed access to one of the world's fastest-growing consumer markets. While some domestic industries in both countries have expressed protectionist concerns, most economists view this as a strategic partnership that will diversify supply chains and boost the economies of both nations.`,
    vocabulary: [
      { word: "Bilateral", pos: "adjective", meaning: "Involving two parties or countries." },
      { word: "Tariffs", pos: "noun", meaning: "Taxes on imported or exported goods." },
      { word: "Pharmaceutical", pos: "adjective", meaning: "Relating to medicinal drugs." },
      { word: "Prosperous", pos: "adjective", meaning: "Successful in material terms." },
      { word: "Protectionist", pos: "adjective", meaning: "Shielding domestic industries from foreign competition." },
      { word: "Strategic", pos: "adjective", meaning: "Relating to long-term overall aims." },
      { word: "Diversify", pos: "verb", meaning: "To make or become more varied." },
      { word: "Consumer", pos: "noun", meaning: "Someone who buys goods." },
      { word: "Partnership", pos: "noun", meaning: "An association of two or more." },
      { word: "Milestone", pos: "noun", meaning: "A significant stage." }
    ],
    comprehensionContent: [
      { question: "What are the primary products that each country expects to export more of under this new agreement?", answer: "New Zealand expects to export more dairy and fruit, while India focuses on pharmaceutical drugs and software services." },
      { question: "How does the trade deal specifically benefit the technology sector in India?", answer: "The agreement makes it easier for skilled Indian tech professionals to obtain visas to work and travel in New Zealand." },
      { question: "What is the 'protectionist' concern mentioned, and how do economists respond to it?", answer: "Some industries worry that foreign competition will hurt them, but economists argue the deal is a 'strategic' way to grow and protect the overall economy." }
    ],
    vocabQuiz: [
      { question: "The two neighbors reached a __________ agreement about the fence.", answer: "bilateral" },
      { question: "The city was very __________ and had many new buildings.", answer: "prosperous" },
      { question: "Companies try to __________ their products to reach more people.", answer: "diversify" },
      { question: "The average __________ is now spending less money on luxury items.", answer: "consumer" },
      { question: "The government decided to lower the __________ on milk.", answer: "tariffs" },
      { question: "This was a __________ move to win the market.", answer: "strategic" }
    ],
    vocabKey: ["bilateral", "prosperous", "diversify", "consumer", "tariffs", "strategic"],
    shortResponse: "How can a trade agreement between two very different countries help them both? Think about what each country is good at."
  },

  // ===== ADULT (17+) — APRIL 29, 2026 =====

  {
    id: 19,
    topic: "Social Studies",
    ageGroup: "adult",
    title: "The 2026 Iran War: Humanitarian and Strategic Costs",
    suggestedTimer: 180,
    level: "Advanced",
    warmup: {
      predictionQuestions: ["What are the long-term effects of a naval blockade?", "How does regional conflict shift global alliances?", "Can modern diplomacy stop a war?"]
    },
    content: `As the conflict involving Iran enters its second month, the scale of the crisis has fundamentally altered global geopolitics. Reports from April 29 indicate that the humanitarian toll within Iran is reaching a critical point, with thousands of casualties and widespread displacement. The U.S.-led naval blockade of the Strait of Hormuz has not only crippled Iran's economy but has also triggered a global energy shock, with Brent crude prices surging past $111 per barrel.

The strategic landscape is equally turbulent. The U.S. administration is currently evaluating a new Iranian proposal to reopen the waterway, yet internal reports suggest a deep skepticism regarding the terms. This war is no longer a localized dispute; it is a profound challenge to the post-Cold War international order. As nations in Europe and Asia scramble to rearm, the conflict underscores the fragility of global supply chains and the devastating human cost of modern warfare in an interconnected world.`,
    vocabulary: [
      { word: "Geopolitics", pos: "noun", meaning: "Politics influenced by geographical factors." },
      { word: "Humanitarian", pos: "adjective", meaning: "Concerned with human welfare." },
      { word: "Displacement", pos: "noun", meaning: "Moving something from its place." },
      { word: "Turbulent", pos: "adjective", meaning: "Characterized by conflict or confusion." },
      { word: "Profound", pos: "adjective", meaning: "Very great or intense." },
      { word: "Fragility", pos: "noun", meaning: "The quality of being easily broken." },
      { word: "Interconnected", pos: "adjective", meaning: "Mutually joined or related." },
      { word: "Dispute", pos: "noun", meaning: "A disagreement or argument." },
      { word: "Casualties", pos: "noun", meaning: "People killed or injured." },
      { word: "Skepticism", pos: "noun", meaning: "A doubting attitude." }
    ],
    comprehensionContent: [
      { question: "Analyze the multifaceted impact of the Strait of Hormuz blockade on both the regional conflict and the global economy.", answer: "The blockade has devastated Iran's internal economy while simultaneously causing a massive energy shock that has driven global oil prices to historic highs." },
      { question: "How does the passage characterize the broader impact of this war on the established 'international order'?", answer: "The war is described as a 'profound challenge' that is forcing nations worldwide to rearm and reconsider their long-standing strategic alliances." },
      { question: "What is the implied significance of the 'deep skepticism' mentioned regarding the latest Iranian peace proposal?", answer: "It suggests that despite the critical nature of the crisis, the U.S. administration does not yet trust Iran's intentions or the terms they have offered." }
    ],
    vocabQuiz: [
      { question: "The war caused a massive __________ crisis for the refugees.", answer: "humanitarian" },
      { question: "The country's history has been very __________ and full of wars.", answer: "turbulent" },
      { question: "The __________ of the glass made it hard to ship safely.", answer: "fragility" },
      { question: "We live in an __________ world where everyone depends on each other.", answer: "interconnected" },
      { question: "The discovery had a __________ impact on medicine.", answer: "profound" },
      { question: "Thousands of families faced __________ because of the fire.", answer: "displacement" }
    ],
    vocabKey: ["humanitarian", "turbulent", "fragility", "interconnected", "profound", "displacement"],
    shortResponse: "In an interconnected global economy, can any conflict truly remain 'localized'? Analyze the mechanisms that spread the impact of war."
  },
  {
    id: 20,
    topic: "Economics",
    ageGroup: "adult",
    title: "The UAE's OPEC Exit: A Tectonic Shift in Oil Markets",
    suggestedTimer: 180,
    level: "Advanced",
    warmup: {
      predictionQuestions: ["Why would a major producer leave a powerful cartel?", "How does market flexibility impact national sovereignty?", "What is the future of OPEC?"]
    },
    content: `In a decision that has shocked the financial world, the United Arab Emirates announced today its formal withdrawal from OPEC and OPEC+. The UAE, the organization's third-largest producer, stated that the move is essential to secure its national interests and provide the flexibility needed to monetize its vast oil reserves. This exit marks the most significant blow to the Saudi-led cartel in decades, effectively undermining its ability to manage global supply.

The economic fallout was immediate, with market volatility spiking as analysts debated the long-term consequences. Some experts predict a 'price war' as the UAE increases production to gain market share, which could eventually lower inflation in Western nations. However, others warn that the disintegration of OPEC's unity will lead to permanent instability in energy markets. This move signals a fundamental transition toward energy independence and the prioritization of national economic goals over collective agreements.`,
    vocabulary: [
      { word: "Tectonic", pos: "adjective", meaning: "Relating to significant structural change." },
      { word: "Withdrawal", pos: "noun", meaning: "The action of withdrawing something." },
      { word: "Monetize", pos: "verb", meaning: "Convert into currency." },
      { word: "Cartel", pos: "noun", meaning: "An association to maintain high prices." },
      { word: "Undermining", pos: "verb", meaning: "Lessening the effectiveness or power." },
      { word: "Volatility", pos: "noun", meaning: "Liability to change rapidly." },
      { word: "Disintegration", pos: "noun", meaning: "Process of losing cohesion." },
      { word: "Prioritization", pos: "noun", meaning: "Treating something as more important." },
      { word: "Sovereignty", pos: "noun", meaning: "Supreme power or authority." },
      { word: "Inflation", pos: "noun", meaning: "General increase in prices." }
    ],
    comprehensionContent: [
      { question: "Analyze the strategic reasoning behind the UAE’s decision to leave the Saudi-led OPEC cartel.", answer: "The UAE wants the freedom to produce and sell its oil reserves at its own pace to maximize its national income, rather than following the group's production limits." },
      { question: "How does the passage suggest the UAE's exit will affect OPEC’s historical role in the global market?", answer: "The exit is described as a 'blow' that 'undermines' OPEC's power, suggesting the group will no longer be able to effectively control global oil prices." },
      { question: "What are the two conflicting economic predictions mentioned regarding the impact on Western nations?", answer: "One prediction is that a 'price war' will lower inflation for the West, while the other warns that the loss of unity will cause permanent market instability." }
    ],
    vocabQuiz: [
      { question: "The sudden change in rules caused a __________ shift in the company.", answer: "tectonic" },
      { question: "The __________ of the stock market made investors very nervous.", answer: "volatility" },
      { question: "He is __________ the team's confidence by constant criticism.", answer: "undermining" },
      { question: "The slow __________ of the old building was sad to see.", answer: "disintegration" },
      { question: "The sudden __________ of troops caused a lot of worry.", answer: "withdrawal" },
      { question: "High __________ means food is more expensive.", answer: "inflation" }
    ],
    vocabKey: ["tectonic", "volatility", "undermining", "disintegration", "withdrawal", "inflation"],
    shortResponse: "Does the decline of powerful cartels like OPEC make the global economy more fair or more dangerous? Discuss."
  },
  {
    id: 21,
    topic: "Technology",
    ageGroup: "adult",
    title: "The AI Bubble: OpenAI's Revenue Miss and Market Realities",
    suggestedTimer: 180,
    level: "Advanced",
    warmup: {
      predictionQuestions: ["What is an economic 'bubble'?", "Can AI justify its multi-billion dollar costs?", "Is user acquisition more important than profit?"]
    },
    content: `The tech industry faced a harsh reality check today, April 29, 2026, following reports that OpenAI failed to meet its aggressive revenue and user acquisition targets for the first quarter. This news has reignited fears of an 'AI bubble,' similar to the dot-com crash of 2000. Investors are beginning to question whether the astronomical costs of building and maintaining massive AI infrastructure can ever be truly offset by subscription fees and enterprise services.

The fallout was felt immediately in the stock market, with partners and infrastructure providers seeing significant slumps. Critics argue that the current AI model is fundamentally unsustainable, relying on constant multi-billion dollar infusions of capital without a clear path to profitability. While OpenAI maintains that its long-term mission remains sound, the 'technical optimism' of the previous two years is being replaced by a more cautious, data-driven assessment of AI's actual economic value.`,
    vocabulary: [
      { word: "Acquisition", pos: "noun", meaning: "The learning or developing of a skill." },
      { word: "Reignited", pos: "verb", meaning: "Kindled again." },
      { word: "Astronomical", pos: "adjective", meaning: "Extremely large." },
      { word: "Infrastructure", pos: "noun", meaning: "Basic physical structures needed." },
      { word: "Unsustainable", pos: "adjective", meaning: "Not able to be maintained." },
      { word: "Infusions", pos: "noun", meaning: "Introduction of new elements." },
      { word: "Profitability", pos: "noun", meaning: "Yielding profit." },
      { word: "Assessment", pos: "noun", meaning: "Evaluation of nature or quality." },
      { word: "Aggressive", pos: "adjective", meaning: "Determined and forceful." },
      { word: "Subscription", pos: "noun", meaning: "Advance payment for a service." }
    ],
    comprehensionContent: [
      { question: "Analyze the reasoning for why OpenAI’s recent financial report has triggered comparisons to the 'dot-com crash' of 2000.", answer: "Both situations involve massive investments and excitement for new technology that failed to generate the actual profits needed to justify their extremely high costs." },
      { question: "According to the passage, what is the 'fundamental' sustainability problem facing the current AI business model?", answer: "The model relies on constant, multi-billion dollar investments of capital to survive, but it hasn't proven it can make enough money to cover those costs." },
      { question: "How has the market's 'technical optimism' shifted in response to the latest revenue data?", answer: "The optimism is being replaced by a cautious and data-driven approach, as people are now demanding proof of real economic value rather than just potential." }
    ],
    vocabQuiz: [
      { question: "The price of the new stadium was __________.", answer: "astronomical" },
      { question: "The city needs better __________ like roads and bridges.", answer: "infrastructure" },
      { question: "Cutting down all the trees is an __________ practice.", answer: "unsustainable" },
      { question: "The doctor did a careful __________ of the patient's condition.", answer: "assessment" },
      { question: "The company's latest __________ was a small tech firm.", answer: "acquisition" },
      { question: "The company finally reached __________ this year.", answer: "profitability" }
    ],
    vocabKey: ["astronomical", "infrastructure", "unsustainable", "assessment", "acquisition", "profitability"],
    shortResponse: "Should companies be allowed to spend billions on technology that doesn't yet make a profit? What are the risks to the wider economy?"
  },
  {
    id: 22,
    topic: "Civics",
    ageGroup: "adult",
    title: "Prosecuting the President: The Washington Assassination Trial",
    suggestedTimer: 180,
    level: "Advanced",
    warmup: {
      predictionQuestions: ["How does a federal trial for assassination differ from others?", "What is the impact of political violence on democracy?", "How is evidence handled in high-stakes security cases?"]
    },
    content: `Federal prosecutors today officially charged Cole Tomas Allen with the attempted assassination of President Trump, following the shooting at the White House Correspondents' Dinner last weekend. The case, which is being fast-tracked through the legal system, has ignited a fierce national debate over the adequacy of current security protocols and the rising tide of political extremism. 

Legal experts suggest that the trial will be a complex test of federal law, involving mountains of digital evidence and testimony from high-ranking Secret Service officials. While the administration has praised the 'lethal vigilance' of the protective detail, critics are demanding a transparent investigation into how a suspect was able to bypass multiple security tiers. The outcome of the trial is seen as a critical marker for the future of domestic security and the protection of the nation's highest leadership during a period of intense global and domestic instability.`,
    vocabulary: [
      { word: "Prosecuting", pos: "verb", meaning: "Instituting legal proceedings." },
      { word: "Adequacy", pos: "noun", meaning: "Quality of being good enough." },
      { word: "Extremism", pos: "noun", meaning: "Holding of extreme views." },
      { word: "Testimony", pos: "noun", meaning: "Formal statement in court." },
      { word: "Vigilance", pos: "noun", meaning: "Keeping careful watch." },
      { word: "Instability", pos: "noun", meaning: "Lack of stability." },
      { word: "Bypass", pos: "verb", meaning: "To go past or around." },
      { word: "Tiers", pos: "noun", meaning: "Series of rows or levels." },
      { word: "Transparent", pos: "adjective", meaning: "Easy to see through; honest." },
      { word: "Protocols", pos: "noun", meaning: "Official systems of rules." }
    ],
    comprehensionContent: [
      { question: "Analyze the core disagreement between the administration and its critics regarding the Secret Service’s performance during the incident.", answer: "The administration views the response as a success of 'vigilance,' while critics see it as a failure because the suspect was able to 'bypass' multiple security levels." },
      { question: "What makes this specific trial a 'complex test' of the federal legal system according to the passage?", answer: "The trial involves vast amounts of digital evidence and requires testimony from top-level security officials, making it a difficult and high-stakes legal process." },
      { question: "How does the text link this domestic incident to the broader context of 'global instability'?", answer: "The passage suggests that the incident is a reflection of a wider period of danger and chaos that exists both within the country and around the world." }
    ],
    vocabQuiz: [
      { question: "The government is __________ the suspect for several crimes.", answer: "prosecuting" },
      { question: "The guard showed great __________ during his night shift.", answer: "vigilance" },
      { question: "It is important to follow the safety __________ in a crisis.", answer: "protocols" },
      { question: "The computer system was able to __________ the old password.", answer: "bypass" },
      { question: "The rise of __________ is a threat to world peace.", answer: "extremism" },
      { question: "The country is facing a period of political __________.", answer: "instability" }
    ],
    vocabKey: ["prosecuting", "vigilance", "protocols", "bypass", "extremism", "instability"],
    shortResponse: "How can a democracy protect its leaders without becoming a 'police state'? Discuss the balance between safety and openness."
  },
  {
    id: 23,
    topic: "Science",
    ageGroup: "adult",
    title: "The Soil Carbon Feedback Loop: A 40-Year Warning",
    suggestedTimer: 180,
    level: "Advanced",
    warmup: {
      predictionQuestions: ["What is a 'feedback loop'?", "Can soil contribute to global warming?", "Why are long-term studies more reliable?"]
    },
    content: `A landmark 40-year study published today has revealed a terrifying new development in climate science: the 'soil carbon feedback loop.' For decades, scientists believed that carbon stored deep in forest soils was stable and would remain trapped for centuries. However, the study shows that as global temperatures rise, this 'stable' carbon is beginning to degrade and release massive amounts of CO2 back into the atmosphere.

This discovery has profound implications for our climate models. If forest soils become a major source of carbon rather than a storage site, the pace of global warming could accelerate far beyond current predictions. This creates a self-reinforcing loop: higher temperatures lead to more soil carbon release, which in turn leads to even higher temperatures. The findings underscore the urgent need for a more holistic approach to land management and conservation in the fight against climate change.`,
    vocabulary: [
      { word: "Landmark", pos: "adjective", meaning: "Marking an important stage." },
      { word: "Stable", pos: "adjective", meaning: "Firmly established." },
      { word: "Degrade", pos: "verb", meaning: "To break down." },
      { word: "Feedback", pos: "noun", meaning: "Control of a process by its results." },
      { word: "Accelerate", pos: "verb", meaning: "To increase in speed." },
      { word: "Holistic", pos: "adjective", meaning: "Characterized by belief in interconnected parts." },
      { word: "Underscore", pos: "verb", meaning: "To emphasize." },
      { word: "Atmosphere", pos: "noun", meaning: "Gases surrounding Earth." },
      { word: "Profound", pos: "adjective", meaning: "Very great or intense." },
      { word: "Reinforcing", pos: "verb", meaning: "Strengthening." }
    ],
    comprehensionContent: [
      { question: "Explain the fundamental shift in scientific understanding regarding 'stable' soil carbon as described in the study.", answer: "Scientists previously believed deep soil carbon would stay trapped for centuries, but they now realize it breaks down and releases CO2 as the planet warms." },
      { question: "How does the 'self-reinforcing loop' mentioned in the passage work to speed up global warming?", answer: "Rising heat causes soil to release carbon, which traps more heat in the atmosphere, leading to even higher temperatures and more carbon release." },
      { question: "What is the implied consequence for current climate models if this soil carbon discovery is accurate?", answer: "It suggests that current models are too optimistic and that global warming will likely happen much faster than we originally predicted." }
    ],
    vocabQuiz: [
      { question: "The building was very __________ and did not shake during the storm.", answer: "stable" },
      { question: "Chemicals can __________ the quality of the water.", answer: "degrade" },
      { question: "The car began to __________ as it went down the hill.", answer: "accelerate" },
      { question: "We need a __________ plan that looks at the whole city.", answer: "holistic" },
      { question: "This discovery is a __________ in the history of science.", answer: "landmark" },
      { question: "Positive __________ can help a student learn faster.", answer: "feedback" }
    ],
    vocabKey: ["stable", "degrade", "accelerate", "holistic", "landmark", "feedback"],
    shortResponse: "Should we prioritize technology to suck carbon out of the air, or focusing on protecting the carbon already in the ground? Why?"
  },
  {
    id: 24,
    topic: "Civics",
    ageGroup: "adult",
    title: "Media Freedom and Government Power: The ABC License Battle",
    suggestedTimer: 180,
    level: "Advanced",
    warmup: {
      predictionQuestions: ["Should the government control TV licenses?", "Can comedy be a threat to national security?", "What is 'retaliation' in politics?"]
    },
    content: `A major constitutional showdown is brewing today as the administration has directed ABC to file for license renewals for all of its television stations within an unprecedented 30-day window. Legal analysts widely view this move as a direct retaliation for critical remarks made by late-night host Jimmy Kimmel. This action has sparked a fierce debate over the limits of government power and the protection of the First Amendment.

Critics argue that using the FCC (Federal Communications Commission) as a political weapon to silence a major media network sets a dangerous precedent. They warn that it undermines the independence of the press and could lead to a 'chilling effect' on free speech. Supporters of the move maintain that the government has the right to ensure that major broadcasters are acting in the public interest. The outcome of this standoff will likely be decided in the Supreme Court, with profound consequences for the future of media freedom in America.`,
    vocabulary: [
      { word: "Constitutional", pos: "adjective", meaning: "Relating to an established set of principles." },
      { word: "Retaliation", pos: "noun", meaning: "Action of returning a counterattack." },
      { word: "Precedent", pos: "noun", meaning: "An earlier event regarded as an example." },
      { word: "Independence", pos: "noun", meaning: "Free from outside control." },
      { word: "Broadcasters", pos: "noun", meaning: "Organizations that transmit information." },
      { word: "Standoff", pos: "noun", meaning: "Situation in which no progress can be made." },
      { word: "Showdown", pos: "noun", meaning: "A final confrontation." },
      { word: "Unprecedented", pos: "adjective", meaning: "Never done before." },
      { word: "Amendment", pos: "noun", meaning: "A minor change in a document." },
      { word: "Chilling", pos: "adjective", meaning: "Horrifying or frightening." }
    ],
    comprehensionContent: [
      { question: "Analyze the reasoning behind the claim that the administration's action against ABC is a form of 'retaliation'.", answer: "The move is seen as a direct punishment for a specific person's (Jimmy Kimmel) jokes about the First Lady, rather than a normal legal process." },
      { question: "What is the 'chilling effect' that critics fear will happen to other media networks because of this case?", answer: "Critics fear that other networks will become afraid to speak freely or criticize the government to avoid having their own licenses threatened." },
      { question: "According to the passage, where will the final decision on this media freedom standoff likely be made?", answer: "The text states that the case will likely go to the Supreme Court because it involves major questions about constitutional rights." }
    ],
    vocabQuiz: [
      { question: "The lawyer argued that the law was not __________.", answer: "constitutional" },
      { question: "The judge's decision set a __________ for all future cases.", answer: "precedent" },
      { question: "The country celebrated its __________ from colonial rule.", answer: "independence" },
      { question: "There are several major __________ of news in the city.", answer: "broadcasters" },
      { question: "The move was seen as __________ for the previous attack.", answer: "retaliation" },
      { question: "Both sides refuse to move in this long __________.", answer: "standoff" }
    ],
    vocabKey: ["constitutional", "precedent", "independence", "broadcasters", "retaliation", "standoff"],
    shortResponse: "Does the government have the right to punish a news network for what its employees say? Why or why not?"
  }
];
