export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Question {
  id: string;
  team: string;
  difficulty: Difficulty;
  question: string;
  options: string[];
  answer: string;
}

export const TEAMS = [
  { id: 'CSK', name: 'Chennai Super Kings', color: 'from-yellow-400 to-yellow-600' },
  { id: 'MI', name: 'Mumbai Indians', color: 'from-blue-500 to-blue-700' },
  { id: 'RCB', name: 'Royal Challengers Bangalore', color: 'from-red-500 to-red-700' },
  { id: 'KKR', name: 'Kolkata Knight Riders', color: 'from-purple-600 to-purple-800' },
  { id: 'SRH', name: 'Sunrisers Hyderabad', color: 'from-orange-400 to-orange-600' },
  { id: 'RR', name: 'Rajasthan Royals', color: 'from-pink-500 to-pink-700' },
  { id: 'DC', name: 'Delhi Capitals', color: 'from-blue-400 to-red-500' },
  { id: 'PBKS', name: 'Punjab Kings', color: 'from-red-500 to-gray-300' },
  { id: 'GT', name: 'Gujarat Titans', color: 'from-indigo-500 to-teal-500' },
  { id: 'LSG', name: 'Lucknow Super Giants', color: 'from-cyan-500 to-blue-500' },
];

export const allQuestions: Question[] = [
  // RCB
  { id: 'rcb_e1', team: 'RCB', difficulty: 'Easy', question: 'Which player is most associated with RCB?', options: ['Virat Kohli', 'Rohit Sharma', 'MS Dhoni', 'David Warner'], answer: 'Virat Kohli' },
  { id: 'rcb_e2', team: 'RCB', difficulty: 'Easy', question: 'RCB is based in which city?', options: ['Bangalore', 'Mumbai', 'Chennai', 'Delhi'], answer: 'Bangalore' },
  { id: 'rcb_e3', team: 'RCB', difficulty: 'Easy', question: 'What is RCB’s primary color?', options: ['Red', 'Blue', 'Yellow', 'Purple'], answer: 'Red' },
  { id: 'rcb_m1', team: 'RCB', difficulty: 'Medium', question: 'Who scored 175* for RCB in IPL 2013?', options: ['Chris Gayle', 'Virat Kohli', 'AB de Villiers', 'KL Rahul'], answer: 'Chris Gayle' },
  { id: 'rcb_m2', team: 'RCB', difficulty: 'Medium', question: 'How many IPL finals has RCB reached?', options: ['3', '1', '2', '4'], answer: '3' },
  { id: 'rcb_m3', team: 'RCB', difficulty: 'Medium', question: 'Who is known as “Mr. 360” in RCB?', options: ['AB de Villiers', 'Kohli', 'Gayle', 'Maxwell'], answer: 'AB de Villiers' },
  { id: 'rcb_m4', team: 'RCB', difficulty: 'Medium', question: 'Who captained RCB before Faf du Plessis?', options: ['Virat Kohli', 'ABD', 'Kumble', 'Rahul'], answer: 'Virat Kohli' },
  { id: 'rcb_h1', team: 'RCB', difficulty: 'Hard', question: 'Who was RCB’s first captain?', options: ['Rahul Dravid', 'Kumble', 'Pietersen', 'Kallis'], answer: 'Rahul Dravid' },
  { id: 'rcb_h2', team: 'RCB', difficulty: 'Hard', question: 'Against which team did RCB score 263?', options: ['Pune Warriors India', 'MI', 'CSK', 'KKR'], answer: 'Pune Warriors India' },
  { id: 'rcb_h3', team: 'RCB', difficulty: 'Hard', question: 'Who holds record for most runs in one IPL season (973)?', options: ['Virat Kohli', 'Gayle', 'Warner', 'Dhawan'], answer: 'Virat Kohli' },

  // CSK
  { id: 'csk_e1', team: 'CSK', difficulty: 'Easy', question: 'Who is CSK’s iconic captain?', options: ['MS Dhoni', 'Kohli', 'Rohit', 'Warner'], answer: 'MS Dhoni' },
  { id: 'csk_e2', team: 'CSK', difficulty: 'Easy', question: 'CSK is based in which city?', options: ['Chennai', 'Delhi', 'Mumbai', 'Hyderabad'], answer: 'Chennai' },
  { id: 'csk_e3', team: 'CSK', difficulty: 'Easy', question: 'What is CSK’s team color?', options: ['Yellow', 'Blue', 'Red', 'Orange'], answer: 'Yellow' },
  { id: 'csk_m1', team: 'CSK', difficulty: 'Medium', question: 'How many IPL titles has CSK won?', options: ['5', '3', '4', '6'], answer: '5' },
  { id: 'csk_m2', team: 'CSK', difficulty: 'Medium', question: 'Who is CSK’s highest run scorer?', options: ['Suresh Raina', 'Dhoni', 'Faf', 'Watson'], answer: 'Suresh Raina' },
  { id: 'csk_m3', team: 'CSK', difficulty: 'Medium', question: 'Who is called “Mr IPL”?', options: ['Raina', 'Dhoni', 'Bravo', 'Jadeja'], answer: 'Raina' },
  { id: 'csk_m4', team: 'CSK', difficulty: 'Medium', question: 'Which CSK player is known for death bowling?', options: ['Bravo', 'Ashwin', 'Jadeja', 'Morkel'], answer: 'Bravo' },
  { id: 'csk_h1', team: 'CSK', difficulty: 'Hard', question: 'CSK was banned in which year?', options: ['2016', '2015', '2017', '2014'], answer: '2016' },
  { id: 'csk_h2', team: 'CSK', difficulty: 'Hard', question: 'Who hit century in IPL 2018 final?', options: ['Watson', 'Dhoni', 'Raina', 'Faf'], answer: 'Watson' },
  { id: 'csk_h3', team: 'CSK', difficulty: 'Hard', question: 'Who is CSK’s long-time coach?', options: ['Stephen Fleming', 'Dravid', 'Ponting', 'Kirsten'], answer: 'Stephen Fleming' },

  // MI
  { id: 'mi_e1', team: 'MI', difficulty: 'Easy', question: 'Who is MI’s most successful captain?', options: ['Rohit Sharma', 'Dhoni', 'Kohli', 'Warner'], answer: 'Rohit Sharma' },
  { id: 'mi_e2', team: 'MI', difficulty: 'Easy', question: 'MI represents which city?', options: ['Mumbai', 'Pune', 'Delhi', 'Kolkata'], answer: 'Mumbai' },
  { id: 'mi_e3', team: 'MI', difficulty: 'Easy', question: 'What is MI’s primary color?', options: ['Blue', 'Red', 'Yellow', 'Green'], answer: 'Blue' },
  { id: 'mi_m1', team: 'MI', difficulty: 'Medium', question: 'How many IPL titles has MI won?', options: ['5', '4', '3', '6'], answer: '5' },
  { id: 'mi_m2', team: 'MI', difficulty: 'Medium', question: 'Who is MI’s top wicket-taker?', options: ['Malinga', 'Bumrah', 'Harbhajan', 'Pollard'], answer: 'Malinga' },
  { id: 'mi_m3', team: 'MI', difficulty: 'Medium', question: 'Who is MI’s famous finisher?', options: ['Pollard', 'Rohit', 'Pandya', 'Ishan'], answer: 'Pollard' },
  { id: 'mi_m4', team: 'MI', difficulty: 'Medium', question: 'Which bowler is known for yorkers?', options: ['Bumrah & Malinga', 'Only Bumrah', 'Only Malinga', 'None'], answer: 'Bumrah & Malinga' },
  { id: 'mi_h1', team: 'MI', difficulty: 'Hard', question: 'Who was MI’s first captain?', options: ['Sachin Tendulkar', 'Harbhajan', 'Rohit', 'Pollard'], answer: 'Sachin Tendulkar' },
  { id: 'mi_h2', team: 'MI', difficulty: 'Hard', question: 'Who won MOM in 2019 final?', options: ['Bumrah', 'Rohit', 'Pollard', 'Malinga'], answer: 'Bumrah' },
  { id: 'mi_h3', team: 'MI', difficulty: 'Hard', question: 'Who scored 91 in 2013 final?', options: ['Pollard', 'Rohit', 'Rayudu', 'Sachin'], answer: 'Pollard' },

  // KKR
  { id: 'kkr_e1', team: 'KKR', difficulty: 'Easy', question: 'KKR is based in which city?', options: ['Kolkata', 'Delhi', 'Mumbai', 'Jaipur'], answer: 'Kolkata' },
  { id: 'kkr_e2', team: 'KKR', difficulty: 'Easy', question: 'What are KKR’s colors?', options: ['Purple & Gold', 'Blue & Yellow', 'Red & Black', 'Orange'], answer: 'Purple & Gold' },
  { id: 'kkr_e3', team: 'KKR', difficulty: 'Easy', question: 'Who is KKR’s famous former captain?', options: ['Gautam Gambhir', 'Kohli', 'Dhoni', 'Rohit'], answer: 'Gautam Gambhir' },
  { id: 'kkr_m1', team: 'KKR', difficulty: 'Medium', question: 'How many IPL titles has KKR won?', options: ['2', '1', '3', '4'], answer: '2' },
  { id: 'kkr_m2', team: 'KKR', difficulty: 'Medium', question: 'Who led KKR to both titles?', options: ['Gambhir', 'Morgan', 'DK', 'Shreyas'], answer: 'Gambhir' },
  { id: 'kkr_m3', team: 'KKR', difficulty: 'Medium', question: 'Who is KKR’s star spinner?', options: ['Sunil Narine', 'Rashid', 'Ashwin', 'Jadeja'], answer: 'Sunil Narine' },
  { id: 'kkr_m4', team: 'KKR', difficulty: 'Medium', question: 'Who is KKR’s explosive all-rounder?', options: ['Andre Russell', 'Pollard', 'Maxwell', 'Pandya'], answer: 'Andre Russell' },
  { id: 'kkr_h1', team: 'KKR', difficulty: 'Hard', question: 'Who was KKR’s first captain?', options: ['Sourav Ganguly', 'McCullum', 'Gambhir', 'Ponting'], answer: 'Sourav Ganguly' },
  { id: 'kkr_h2', team: 'KKR', difficulty: 'Hard', question: 'Who scored 158* in IPL 2008 opener?', options: ['McCullum', 'Ganguly', 'Hussey', 'Gayle'], answer: 'McCullum' },
  { id: 'kkr_h3', team: 'KKR', difficulty: 'Hard', question: 'Who coached KKR during title wins?', options: ['Trevor Bayliss', 'Fleming', 'Kirsten', 'Ponting'], answer: 'Trevor Bayliss' },

  // SRH
  { id: 'srh_e1', team: 'SRH', difficulty: 'Easy', question: 'SRH is based in which city?', options: ['Hyderabad', 'Delhi', 'Chennai', 'Kolkata'], answer: 'Hyderabad' },
  { id: 'srh_e2', team: 'SRH', difficulty: 'Easy', question: 'What is SRH’s color?', options: ['Orange', 'Blue', 'Red', 'Yellow'], answer: 'Orange' },
  { id: 'srh_e3', team: 'SRH', difficulty: 'Easy', question: 'Who is SRH’s famous opener?', options: ['Warner', 'Rohit', 'Dhoni', 'Kohli'], answer: 'Warner' },
  { id: 'srh_m1', team: 'SRH', difficulty: 'Medium', question: 'How many IPL titles has SRH won?', options: ['1', '2', '3', '0'], answer: '1' },
  { id: 'srh_m2', team: 'SRH', difficulty: 'Medium', question: 'Who captained SRH in 2016?', options: ['Warner', 'Williamson', 'Dhawan', 'Rashid'], answer: 'Warner' },
  { id: 'srh_m3', team: 'SRH', difficulty: 'Medium', question: 'Who is SRH’s star spinner?', options: ['Rashid Khan', 'Narine', 'Ashwin', 'Jadeja'], answer: 'Rashid Khan' },
  { id: 'srh_m4', team: 'SRH', difficulty: 'Medium', question: 'Who is SRH’s key pacer?', options: ['Bhuvneshwar Kumar', 'Bumrah', 'Shami', 'Siraj'], answer: 'Bhuvneshwar Kumar' },
  { id: 'srh_h1', team: 'SRH', difficulty: 'Hard', question: 'SRH replaced which team?', options: ['Deccan Chargers', 'Pune Warriors', 'Kochi', 'RPS'], answer: 'Deccan Chargers' },
  { id: 'srh_h2', team: 'SRH', difficulty: 'Hard', question: 'Who scored most runs for SRH?', options: ['Warner', 'Williamson', 'Dhawan', 'Bairstow'], answer: 'Warner' },
  { id: 'srh_h3', team: 'SRH', difficulty: 'Hard', question: 'Who won multiple Purple Caps for SRH?', options: ['Bhuvneshwar Kumar', 'Rashid', 'Steyn', 'Kaul'], answer: 'Bhuvneshwar Kumar' },

  // RR
  { id: 'rr_e1', team: 'RR', difficulty: 'Easy', question: 'Who won IPL 2008?', options: ['Rajasthan Royals', 'CSK', 'MI', 'KKR'], answer: 'Rajasthan Royals' },
  { id: 'rr_e2', team: 'RR', difficulty: 'Easy', question: 'RR is based in?', options: ['Jaipur', 'Delhi', 'Mumbai', 'Chennai'], answer: 'Jaipur' },
  { id: 'rr_e3', team: 'RR', difficulty: 'Easy', question: 'RR captain?', options: ['Sanju Samson', 'Butler', 'Stokes', 'Ashwin'], answer: 'Sanju Samson' },
  { id: 'rr_m1', team: 'RR', difficulty: 'Medium', question: '2008 captain?', options: ['Shane Warne', 'Dravid', 'Smith', 'Watson'], answer: 'Shane Warne' },
  { id: 'rr_m2', team: 'RR', difficulty: 'Medium', question: 'Explosive opener?', options: ['Buttler', 'Samson', 'Rahane', 'Jaiswal'], answer: 'Buttler' },
  { id: 'rr_m3', team: 'RR', difficulty: 'Medium', question: 'Emerging star?', options: ['Jaiswal', 'Samson', 'Butler', 'Ashwin'], answer: 'Jaiswal' },
  { id: 'rr_m4', team: 'RR', difficulty: 'Medium', question: 'Strategy?', options: ['Young talent', 'Expensive buys', 'Defense', 'Spin'], answer: 'Young talent' },
  { id: 'rr_h1', team: 'RR', difficulty: 'Hard', question: '2008 top scorer?', options: ['Watson', 'Warne', 'Yusuf', 'Smith'], answer: 'Watson' },
  { id: 'rr_h2', team: 'RR', difficulty: 'Hard', question: 'Fastest RR century?', options: ['Yusuf Pathan', 'Butler', 'Samson', 'Watson'], answer: 'Yusuf Pathan' },
  { id: 'rr_h3', team: 'RR', difficulty: 'Hard', question: 'Early coach?', options: ['Warne', 'Dravid', 'Fleming', 'Ponting'], answer: 'Warne' },

  // DC
  { id: 'dc_e1', team: 'DC', difficulty: 'Easy', question: 'Old name?', options: ['Delhi Daredevils', 'Warriors', 'Kings', 'Giants'], answer: 'Delhi Daredevils' },
  { id: 'dc_e2', team: 'DC', difficulty: 'Easy', question: 'City?', options: ['Delhi', 'Lucknow', 'Jaipur', 'Mumbai'], answer: 'Delhi' },
  { id: 'dc_e3', team: 'DC', difficulty: 'Easy', question: 'Captain?', options: ['Pant', 'Warner', 'Shaw', 'Axar'], answer: 'Pant' },
  { id: 'dc_m1', team: 'DC', difficulty: 'Medium', question: 'Final year?', options: ['2020', '2018', '2019', '2021'], answer: '2020' },
  { id: 'dc_m2', team: 'DC', difficulty: 'Medium', question: 'Captain 2020?', options: ['Iyer', 'Pant', 'Warner', 'Dhawan'], answer: 'Iyer' },
  { id: 'dc_m3', team: 'DC', difficulty: 'Medium', question: 'Spinner?', options: ['Kuldeep', 'Ashwin', 'Jadeja', 'Rashid'], answer: 'Kuldeep' },
  { id: 'dc_m4', team: 'DC', difficulty: 'Medium', question: 'Opener?', options: ['Warner', 'Pant', 'Shaw', 'Marsh'], answer: 'Warner' },
  { id: 'dc_h1', team: 'DC', difficulty: 'Hard', question: 'Coach?', options: ['Ponting', 'Dravid', 'Fleming', 'Kirsten'], answer: 'Ponting' },
  { id: 'dc_h2', team: 'DC', difficulty: 'Hard', question: 'Top scorer?', options: ['Pant', 'Warner', 'Dhawan', 'Sehwag'], answer: 'Pant' },
  { id: 'dc_h3', team: 'DC', difficulty: 'Hard', question: 'Hat-trick?', options: ['Amit Mishra', 'Rabada', 'Kuldeep', 'Ishant'], answer: 'Amit Mishra' },

  // PBKS
  { id: 'pbks_e1', team: 'PBKS', difficulty: 'Easy', question: 'Old name?', options: ['Kings XI Punjab', 'Warriors', 'Royals', 'Tigers'], answer: 'Kings XI Punjab' },
  { id: 'pbks_e2', team: 'PBKS', difficulty: 'Easy', question: 'City?', options: ['Mohali', 'Delhi', 'Jaipur', 'Lucknow'], answer: 'Mohali' },
  { id: 'pbks_e3', team: 'PBKS', difficulty: 'Easy', question: 'Star batter?', options: ['KL Rahul', 'Dhoni', 'Kohli', 'Rohit'], answer: 'KL Rahul' },
  { id: 'pbks_m1', team: 'PBKS', difficulty: 'Medium', question: 'Final year?', options: ['2014', '2012', '2016', '2018'], answer: '2014' },
  { id: 'pbks_m2', team: 'PBKS', difficulty: 'Medium', question: 'Captain?', options: ['Bailey', 'Rahul', 'Sehwag', 'Maxwell'], answer: 'Bailey' },
  { id: 'pbks_m3', team: 'PBKS', difficulty: 'Medium', question: 'Fastest century?', options: ['Gayle', 'Rahul', 'Maxwell', 'Sehwag'], answer: 'Gayle' },
  { id: 'pbks_m4', team: 'PBKS', difficulty: 'Medium', question: 'Aggressive batter?', options: ['Maxwell', 'Rahul', 'Mayank', 'Dhawan'], answer: 'Maxwell' },
  { id: 'pbks_h1', team: 'PBKS', difficulty: 'Hard', question: '2014 final scorer?', options: ['Saha', 'Maxwell', 'Sehwag', 'Bailey'], answer: 'Saha' },
  { id: 'pbks_h2', team: 'PBKS', difficulty: 'Hard', question: 'Top scorer?', options: ['Rahul', 'Sehwag', 'Maxwell', 'Dhawan'], answer: 'Rahul' },
  { id: 'pbks_h3', team: 'PBKS', difficulty: 'Hard', question: 'Coach?', options: ['Kumble', 'Ponting', 'Fleming', 'Dravid'], answer: 'Kumble' },

  // GT
  { id: 'gt_e1', team: 'GT', difficulty: 'Easy', question: 'Debut year?', options: ['2022', '2021', '2020', '2019'], answer: '2022' },
  { id: 'gt_e2', team: 'GT', difficulty: 'Easy', question: 'First captain?', options: ['Hardik Pandya', 'Gill', 'Rashid', 'Miller'], answer: 'Hardik Pandya' },
  { id: 'gt_e3', team: 'GT', difficulty: 'Easy', question: 'City?', options: ['Ahmedabad', 'Surat', 'Rajkot', 'Vadodara'], answer: 'Ahmedabad' },
  { id: 'gt_m1', team: 'GT', difficulty: 'Medium', question: 'Title year?', options: ['2022', '2023', '2021', '2020'], answer: '2022' },
  { id: 'gt_m2', team: 'GT', difficulty: 'Medium', question: 'Top batsman?', options: ['Gill', 'Pandya', 'Miller', 'Rashid'], answer: 'Gill' },
  { id: 'gt_m3', team: 'GT', difficulty: 'Medium', question: 'Spinner?', options: ['Rashid', 'Noor', 'Jadeja', 'Ashwin'], answer: 'Rashid' },
  { id: 'gt_m4', team: 'GT', difficulty: 'Medium', question: 'Coach?', options: ['Nehra', 'Dravid', 'Fleming', 'Ponting'], answer: 'Nehra' },
  { id: 'gt_h1', team: 'GT', difficulty: 'Hard', question: 'Orange cap?', options: ['Gill', 'Pandya', 'Miller', 'Wade'], answer: 'Gill' },
  { id: 'gt_h2', team: 'GT', difficulty: 'Hard', question: 'Winning runs?', options: ['Miller', 'Gill', 'Pandya', 'Rashid'], answer: 'Miller' },
  { id: 'gt_h3', team: 'GT', difficulty: 'Hard', question: 'Final opponent?', options: ['RR', 'CSK', 'MI', 'RCB'], answer: 'RR' },

  // LSG
  { id: 'lsg_e1', team: 'LSG', difficulty: 'Easy', question: 'Debut?', options: ['2022', '2021', '2020', '2019'], answer: '2022' },
  { id: 'lsg_e2', team: 'LSG', difficulty: 'Easy', question: 'Captain?', options: ['KL Rahul', 'Stoinis', 'Pooran', 'Hooda'], answer: 'KL Rahul' },
  { id: 'lsg_e3', team: 'LSG', difficulty: 'Easy', question: 'City?', options: ['Lucknow', 'Kanpur', 'Delhi', 'Jaipur'], answer: 'Lucknow' },
  { id: 'lsg_m1', team: 'LSG', difficulty: 'Medium', question: 'Mentor?', options: ['Gambhir', 'Dravid', 'Ponting', 'Fleming'], answer: 'Gambhir' },
  { id: 'lsg_m2', team: 'LSG', difficulty: 'Medium', question: 'Finisher?', options: ['Pooran', 'Rahul', 'Stoinis', 'Hooda'], answer: 'Pooran' },
  { id: 'lsg_m3', team: 'LSG', difficulty: 'Medium', question: 'Playoffs?', options: ['2022 & 2023', '2022', '2023', 'None'], answer: '2022 & 2023' },
  { id: 'lsg_m4', team: 'LSG', difficulty: 'Medium', question: 'All-rounder?', options: ['Stoinis', 'Hooda', 'Krunal', 'Pooran'], answer: 'Stoinis' },
  { id: 'lsg_h1', team: 'LSG', difficulty: 'Hard', question: 'Wicket-taker?', options: ['Avesh Khan', 'Bishnoi', 'Wood', 'Krunal'], answer: 'Avesh Khan' },
  { id: 'lsg_h2', team: 'LSG', difficulty: 'Hard', question: 'Fastest fifty?', options: ['Pooran', 'Rahul', 'Stoinis', 'Hooda'], answer: 'Pooran' },
  { id: 'lsg_h3', team: 'LSG', difficulty: 'Hard', question: 'Owner?', options: ['RPSG Group', 'Reliance', 'Cements', 'Red Chillies'], answer: 'RPSG Group' },
];

export const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const getGameQuestions = (team: string): Question[] => {
  const teamQuestions = allQuestions.filter(q => q.team === team);
  const easy = teamQuestions.filter(q => q.difficulty === 'Easy');
  const medium = teamQuestions.filter(q => q.difficulty === 'Medium');
  const hard = teamQuestions.filter(q => q.difficulty === 'Hard');

  const selectedEasy = shuffleArray(easy).slice(0, 2);
  const selectedMedium = shuffleArray(medium).slice(0, 2);
  const selectedHard = shuffleArray(hard).slice(0, 1);

  const combined = [...selectedEasy, ...selectedMedium, ...selectedHard];
  
  const shuffledQuestions = shuffleArray(combined);
  
  return shuffledQuestions.map(q => ({
    ...q,
    options: shuffleArray(q.options)
  }));
};
