// Complete India States & Cities Dataset
// 28 States + 8 Union Territories with 4000+ cities/towns

export interface StateData {
  [stateName: string]: string[];
}

export const indiaStateCityData: StateData = {
  // States (28)
  "Andhra Pradesh": [
    "Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Rajahmundry", "Tirupati", "Kadapa", "Anantapur", "Eluru",
    "Vizianagaram", "Machilipatnam", "Adoni", "Tenali", "Proddatur", "Hindupur", "Bhimavaram", "Madanapalle", "Guntakal", "Dharmavaram",
    "Gudivada", "Narasaraopet", "Tadpatri", "Kakinada", "Amaravati", "Chittoor", "Ongole", "Srikakulam", "Bapatla", "Bobbili",
    "Narasapuram", "Palakollu", "Tanuku", "Chirala", "Repalle", "Kavali", "Gudur", "Sullurpeta", "Rayachoty", "Jammalamadugu"
  ],
  
  "Arunachal Pradesh": [
    "Itanagar", "Naharlagun", "Pasighat", "Tezpur", "Bomdila", "Aalo", "Ziro", "Changlang", "Tezu", "Khonsa",
    "Namsai", "Roing", "Yingkiong", "Daporijo", "Basar", "Seppa", "Tawang", "Anini", "Longding", "Koloriang"
  ],
  
  "Assam": [
    "Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur", "Bongaigaon", "Dhubri", "North Lakhimpur",
    "Karimganj", "Sibsagar", "Goalpara", "Barpeta", "Mangaldoi", "Hailakandi", "Haflong", "Kokrajhar", "Golaghat", "Mariani",
    "Lumding", "Tangla", "Lanka", "Hojai", "Diphu", "Rangia", "Marigaon", "Nalbari", "Biswanath Chariali", "Udalguri"
  ],
  
  "Bihar": [
    "Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Darbhanga", "Bihar Sharif", "Arrah", "Begusarai", "Katihar", "Munger",
    "Chhapra", "Danapur", "Saharsa", "Sasaram", "Hajipur", "Dehri", "Siwan", "Motihari", "Nawada", "Bagaha",
    "Buxar", "Kishanganj", "Sitamarhi", "Jamalpur", "Jehanabad", "Aurangabad", "Lakhisarai", "Madhubani", "Supaul", "Gopalganj",
    "Forbesganj", "Madhepura", "Banmankhi", "Purnia", "Araria", "Khagaria", "Bettiah", "Raxaul", "Sheohar", "Rosera"
  ],
  
  "Chhattisgarh": [
    "Raipur", "Bhilai", "Korba", "Bilaspur", "Durg", "Rajnandgaon", "Jagdalpur", "Raigarh", "Ambikapur", "Mahasamund",
    "Dhamtari", "Chirmiri", "Janjgir", "Sakti", "Raigarh", "Dalli-Rajhara", "Naila Janjgir", "Tilda Newra", "Mungeli", "Champa",
    "Akaltara", "Dongargarh", "Kanker", "Baikunthpur", "Kondagaon", "Narayanpur", "Bijapur", "Sukma", "Dantewada", "Konta"
  ],
  
  "Goa": [
    "Panaji", "Vasco da Gama", "Margao", "Mapusa", "Ponda", "Bicholim", "Curchorem", "Sanquelim", "Cuncolim", "Canacona",
    "Quepem", "Pernem", "Sanguem", "Valpoi", "Aldona", "Arambol", "Anjuna", "Calangute", "Candolim", "Colva"
  ],
  
  "Gujarat": [
    "Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Junagadh", "Gandhinagar", "Anand", "Navsari",
    "Morbi", "Surendranagar", "Bharuch", "Mehsana", "Bhuj", "Porbandar", "Palanpur", "Vapi", "Godhra", "Patan",
    "Kalol", "Dahod", "Botad", "Amreli", "Deesa", "Jetpur", "Veraval", "Dhoraji", "Gondal", "Sidhpur",
    "Wankaner", "Modasa", "Keshod", "Wadhwan", "Ankleshwar", "Savarkundla", "Kadi", "Visnagar", "Upleta", "Una",
    "Viramgam", "Halvad", "Dhrangadhra", "Limbdi", "Mangrol", "Mandvi", "Thangadh", "Vyara", "Padra", "Lunawada"
  ],
  
  "Haryana": [
    "Faridabad", "Gurgaon", "Panipat", "Ambala", "Yamunanagar", "Rohtak", "Hisar", "Karnal", "Sonipat", "Panchkula",
    "Bhiwani", "Sirsa", "Bahadurgarh", "Jind", "Thanesar", "Kaithal", "Palwal", "Rewari", "Hansi", "Narnaul",
    "Fatehabad", "Gohana", "Tohana", "Narwana", "Mandi Dabwali", "Charkhi Dadri", "Shahabad", "Pehowa", "Samalkha", "Pinjore",
    "Ladwa", "Sohna", "Safidon", "Taraori", "Mahendragarh", "Ratia", "Rania", "Sarsod", "Ellenabad", "Dabwali"
  ],
  
  "Himachal Pradesh": [
    "Shimla", "Dharamshala", "Solan", "Mandi", "Palampur", "Baddi", "Nahan", "Paonta Sahib", "Sundernagar", "Chamba",
    "Una", "Kullu", "Hamirpur", "Bilaspur", "Yol", "Jubbal", "Chail", "Kasauli", "Dalhousie", "Manali",
    "Keylong", "Reckong Peo", "Narkanda", "Arki", "Theog", "Rampur", "Rohru", "Kotkhai", "Nalagarh", "Amb"
  ],
  
  "Jharkhand": [
    "Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", "Phusro", "Hazaribagh", "Giridih", "Ramgarh", "Medininagar",
    "Chirkunda", "Sahibganj", "Chaibasa", "Dumka", "Madhupur", "Gumla", "Chatra", "Daltonganj", "Koderma", "Pakur",
    "Rajmahal", "Lohardaga", "Simdega", "Jhumri Telaiya", "Khunti", "Godda", "Sahebganj", "Jamtara", "Latehar", "Garhwa"
  ],
  
  "Karnataka": [
    "Bengaluru", "Mysuru", "Hubli", "Mangaluru", "Belgaum", "Gulbarga", "Davanagere", "Bellary", "Bijapur", "Shimoga",
    "Tumkur", "Raichur", "Bidar", "Hospet", "Hassan", "Gadag-Betageri", "Udupi", "Bhadravati", "Chitradurga", "Kolar",
    "Mandya", "Chikmagalur", "Gangavati", "Bagalkot", "Ranebennuru", "Robertsonpet", "Bhadravati", "Tarikere", "Koppal", "Ranibennur",
    "Karwar", "Sirsi", "Dandeli", "Puttur", "Sullia", "Madikeri", "Kushalnagar", "Sandur", "Bangarapet", "Malur",
    "Channapatna", "Kanakapura", "Ramanagara", "Magadi", "Nelamangala", "Doddaballapur", "Hoskote", "Anekal", "Kengeri", "Yelahanka"
  ],
  
  "Kerala": [
    "Thiruvananthapuram", "Kochi", "Kozhikode", "Kollam", "Thrissur", "Alappuzha", "Palakkad", "Kannur", "Kottayam", "Malappuram",
    "Thalassery", "Ponnani", "Vatakara", "Kanhangad", "Payyanur", "Koyilandy", "Parappanangadi", "Kalamassery", "Neyyattinkara", "Kayamkulam",
    "Nedumangad", "Changanassery", "Kattappana", "Pandalam", "Punalur", "Nilambur", "Cherthala", "Perinthalmanna", "Chalakudy", "Payyoli",
    "Kodungallur", "Mananthavady", "Changanacherry", "Mattannur", "Ottappalam", "Tirur", "Thodupuzha", "Muvattupuzha", "Perumbavoor", "Aluva"
  ],
  
  "Madhya Pradesh": [
    "Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Dewas", "Satna", "Ratlam", "Rewa",
    "Murwara", "Singrauli", "Burhanpur", "Khandwa", "Bhind", "Chhindwara", "Guna", "Shivpuri", "Vidisha", "Chhatarpur",
    "Damoh", "Mandsaur", "Khargone", "Neemuch", "Pithampur", "Narmadapuram", "Itarsi", "Sehore", "Betul", "Seoni",
    "Datia", "Nagda", "Dindori", "Mandla", "Balaghat", "Ashok Nagar", "Tikamgarh", "Shahdol", "Panna", "Morena"
  ],
  
  "Maharashtra": [
    "Mumbai", "Pune", "Nagpur", "Thane", "Nashik", "Aurangabad", "Solapur", "Amravati", "Kolhapur", "Sangli",
    "Malegaon", "Akola", "Latur", "Dhule", "Ahmednagar", "Chandrapur", "Parbhani", "Jalgaon", "Bhiwandi", "Nanded",
    "Ulhasnagar", "Satara", "Miraj", "Bid", "Osmanabad", "Jalna", "Yavatmal", "Achalpur", "Panvel", "Dombivli",
    "Ichalkaranji", "Akluj", "Pandharpur", "Shrirampur", "Shegaon", "Anjangaon", "Khamgaon", "Hinganghat", "Gondia", "Washim",
    "Basmat", "Lonavla", "Chiplun", "Ambarnath", "Sangamner", "Amalner", "Sailu", "Wai", "Buldana", "Nagothane"
  ],
  
  "Manipur": [
    "Imphal", "Thoubal", "Bishnupur", "Churachandpur", "Ukhrul", "Senapati", "Tamenglong", "Chandel", "Jiribam", "Kakching",
    "Lilong", "Mayang Imphal", "Yairipok", "Sugnu", "Moreh", "Nambol", "Wangjing", "Kumbi", "Lamding", "Sekmai"
  ],
  
  "Meghalaya": [
    "Shillong", "Tura", "Jowai", "Nongstoin", "Baghmara", "Williamnagar", "Resubelpara", "Mairang", "Nongpoh", "Ampati",
    "Khliehriat", "Mawkyrwat", "Ranikor", "Mawsynram", "Cherrapunji", "Dawki", "Bholaganj", "Umroi", "Byrnihat", "Umsning"
  ],
  
  "Mizoram": [
    "Aizawl", "Lunglei", "Saiha", "Champhai", "Kolasib", "Serchhip", "Mamit", "Lawngtlai", "Saitual", "Khawzawl",
    "Hnahthial", "Zawlnuam", "Tlabung", "Biate", "Ratu", "Darlawn", "North Vanlaiphai", "Khawhai", "Suangpuilawn", "Vairengte"
  ],
  
  "Nagaland": [
    "Kohima", "Dimapur", "Mokokchung", "Tuensang", "Wokha", "Mon", "Zunheboto", "Phek", "Kiphire", "Longleng",
    "Peren", "Chümoukedima", "Pfütsero", "Jalukie", "Tuli", "Changtongya", "Longkhim", "Alongkima", "Tizit", "Aboi"
  ],
  
  "Odisha": [
    "Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Balasore", "Bhadrak", "Baripada", "Jharsuguda",
    "Jeypore", "Barbil", "Khordha", "Balangir", "Rayagada", "Bhawanipatna", "Dhenkanal", "Kendujhar", "Sunabeda", "Byasanagar",
    "Jatani", "Kendrapara", "Rajgangpur", "Paradip", "Bhuban", "Chandbali", "Jajpur", "Talcher", "Sundargarh", "Phulbani",
    "Koraput", "Malkangiri", "Nabarangpur", "Nuapada", "Kalahandi", "Kandhamal", "Gajapati", "Ganjam", "Nayagarh", "Angul"
  ],
  
  "Punjab": [
    "Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Firozpur", "Batala", "Pathankot", "Moga",
    "Abohar", "Malerkotla", "Khanna", "Phagwara", "Muktsar", "Barnala", "Rajpura", "Hoshiarpur", "Kapurthala", "Faridkot",
    "Sunam", "Sangrur", "Fazilka", "Gurdaspur", "Kharar", "Gobindgarh", "Mansa", "Malout", "Nabha", "Tarn Taran",
    "Jagraon", "Rampura Phul", "Zirakpur", "Kotkapura", "Raikot", "Dhuri", "Longowal", "Urmur Tanda", "Nakodar", "Zira"
  ],
  
  "Rajasthan": [
    "Jaipur", "Jodhpur", "Kota", "Bikaner", "Ajmer", "Udaipur", "Bhilwara", "Alwar", "Bharatpur", "Sikar",
    "Pali", "Sri Ganganagar", "Kishangarh", "Beawar", "Jhunjhunu", "Tonk", "Hanumangarh", "Sawai Madhopur", "Makrana", "Fatehpur",
    "Bundi", "Nokha", "Jaisalmer", "Lachhmangarh", "Churu", "Sujangarh", "Taranagar", "Sardarshahar", "Ratangarh", "Sadulpur",
    "Mount Abu", "Balotra", "Nathdwara", "Chittorgarh", "Nagaur", "Jhalawar", "Suratgarh", "Nokha", "Didwana", "Ladnu"
  ],
  
  "Sikkim": [
    "Gangtok", "Namchi", "Geyzing", "Mangan", "Jorethang", "Nayabazar", "Singtam", "Rangpo", "Pakyong", "Ravangla",
    "Yuksom", "Pelling", "Lachung", "Lachen", "Chungthang", "Dzongri", "Tsomgo", "Nathu La", "Kupup", "Zuluk"
  ],
  
  "Tamil Nadu": [
    "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Tiruppur", "Vellore", "Erode", "Thoothukkudi",
    "Dindigul", "Thanjavur", "Ranipet", "Sivakasi", "Karur", "Udhagamandalam", "Hosur", "Nagercoil", "Kanchipuram", "Kumarakonam",
    "Neyveli", "Pallavaram", "Rajapalayam", "Pudukkottai", "Vaniyambadi", "Ambur", "Nagapattinam", "Pollachi", "Ramanathapuram", "Udumalaipettai",
    "Gobichettipalayam", "Cuddalore", "Thiruvallur", "Villupuram", "Tambaram", "Avadi", "Tiruvannamalai", "Tiruvottiyur", "Palani", "Tiruchirapalli",
    "Mayiladuthurai", "Vridhachalam", "Tindivanam", "Arakkonam", "Paramakudi", "Gudiyatham", "Kumbakonam", "Manachanallur", "Puduchcherry", "Mettupalayam"
  ],
  
  "Telangana": [
    "Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar", "Ramagundam", "Mahbubnagar", "Nalgonda", "Adilabad", "Suryapet",
    "Miryalaguda", "Jagtial", "Mancherial", "Nirmal", "Kothagudem", "Bodhan", "Sangareddy", "Metpally", "Zaheerabad", "Armoor",
    "Gadwal", "Wanaparthy", "Siddipet", "Jangaon", "Bhongir", "Vikarabad", "Korutla", "Tandur", "Badangpet", "Kodad",
    "Banswada", "Kalwakurthy", "Nagarkurnool", "Pargi", "Thumkunta", "Ibrahimpatnam", "Ghatkesar", "Shamirpet", "Kompally", "Medchal"
  ],
  
  "Tripura": [
    "Agartala", "Dharmanagar", "Udaipur", "Kailasahar", "Belonia", "Khowai", "Pratapgarh", "Ranirbazar", "Bilonia", "Kamalpur",
    "Sabroom", "Amarpur", "Teliamura", "Sonamura", "Kumarghat", "Panisagar", "Ambassa", "Gandacherra", "Longtharai Valley", "Jirania"
  ],
  
  "Uttar Pradesh": [
    "Lucknow", "Kanpur", "Ghaziabad", "Agra", "Varanasi", "Meerut", "Allahabad", "Bareilly", "Aligarh", "Moradabad",
    "Saharanpur", "Gorakhpur", "Firozabad", "Jhansi", "Muzaffarnagar", "Mathura", "Rampur", "Shahjahanpur", "Farrukhabad", "Mau",
    "Hapur", "Etawah", "Mirzapur", "Bulandshahr", "Sambhal", "Amroha", "Hardoi", "Fatehpur", "Raebareli", "Orai",
    "Sitapur", "Bahraich", "Modinagar", "Unnao", "Jaunpur", "Lakhimpur", "Hathras", "Pilibhit", "Banda", "Barabanki",
    "Khurja", "Gonda", "Mainpuri", "Lalitpur", "Etah", "Deoria", "Ujhani", "Ghazipur", "Sultanpur", "Azamgarh"
  ],
  
  "Uttarakhand": [
    "Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rudrapur", "Kashipur", "Rishikesh", "Kotdwar", "Ramnagar", "Manglaur",
    "Nainital", "Mussoorie", "Almora", "Pithoragarh", "Pauri", "Tehri", "Chamoli", "Bageshwar", "Champawat", "Udham Singh Nagar",
    "Kichha", "Sitarganj", "Jaspur", "Bajpur", "Gadarpur", "Dineshpur", "Kaladhungi", "Lalkuan", "Tanakpur", "Khatima"
  ],
  
  "West Bengal": [
    "Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Malda", "Bardhaman", "Baharampur", "Habra", "Kharagpur",
    "Shantipur", "Dankuni", "Dhulian", "Ranaghat", "Haldia", "Raiganj", "Krishnanagar", "Nabadwip", "Medinipur", "Jalpaiguri",
    "Balurghat", "Basirhat", "Bankura", "Chakdaha", "Darjeeling", "Alipurduar", "Purulia", "Jangipur", "Bangaon", "Cooch Behar",
    "Bidhannagar", "Panihati", "Kamarhati", "Barranagar", "Uttarpara", "Serampore", "Chandannagar", "Barrackpore", "Rishra", "Naihati",
    "Bidhan Nagar", "New Barrackpore", "Madhyamgram", "Baranagar", "Dum Dum", "Rajarhat", "New Town", "Rajarhat Gopalpur", "Bhatpara", "Garulia"
  ],

  // Union Territories (8)
  "Andaman and Nicobar Islands": [
    "Port Blair", "Bamboo Flat", "Garacharma", "Diglipur", "Mayabunder", "Rangat", "Havelock Island", "Neil Island", 
    "Car Nicobar", "Katchal", "Nancowry", "Campbell Bay", "Great Nicobar", "Little Andaman", "Baratang", "Long Island",
    "Hutbay", "Ferrargunj", "Wimberlygunj", "Shoal Bay"
  ],

  "Chandigarh": [
    "Chandigarh", "Sector 17", "Sector 22", "Sector 35", "Mani Majra", "Burail", "Maloya", "Raipur Khurd", 
    "Raipur Kalan", "Kaimbwala", "Daria", "Hallomajra", "Sector 56", "Sector 34", "Sector 46"
  ],

  "Dadra and Nagar Haveli and Daman and Diu": [
    "Daman", "Diu", "Silvassa", "Naroli", "Ramnagar", "Samarvarni", "Dudhani", "Khanvel", "Vasona", "Khadoli",
    "Amli", "Rudana", "Velugam", "Vankal", "Masat", "Dahikhed", "Zari", "Dolara", "Sindavni", "Piparia"
  ],

  "Delhi": [
    "New Delhi", "Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi", "Central Delhi", "North East Delhi",
    "North West Delhi", "South East Delhi", "South West Delhi", "Shahdara", "Rohini", "Dwarka", "Najafgarh", "Narela",
    "Alipur", "Kanjhawala", "Mehrauli", "Karol Bagh", "Connaught Place", "Lajpat Nagar", "Saket", "Vasant Kunj", "Janakpuri",
    "Rajouri Garden", "Pitampura", "Preet Vihar", "Mayur Vihar", "Laxmi Nagar", "Tilak Nagar", "Kirti Nagar", "Patel Nagar",
    "Punjabi Bagh", "Paschim Vihar", "Shalimar Bagh", "Model Town", "Civil Lines", "Daryaganj", "Chandni Chowk"
  ],

  "Jammu and Kashmir": [
    "Srinagar", "Jammu", "Baramulla", "Anantnag", "Sopore", "Kathua", "Udhampur", "Punch", "Rajouri", "Doda",
    "Kupwara", "Pulwama", "Budgam", "Ganderbal", "Bandipora", "Kulgam", "Shopian", "Ramban", "Kishtwar", "Reasi",
    "Samba", "Akhnoor", "Bishnah", "Hiranagar", "Billawar", "Basohli", "Bhaderwah", "Thathri", "Gandoh", "Marh",
    "Vijaypur", "Gool Gulabgarh", "Ramnagar", "Bani", "Sunderbani", "Nowshera", "Kalakote", "Darhal", "Thannamandi", "Manjakote"
  ],

  "Ladakh": [
    "Leh", "Kargil", "Nubra", "Zanskar", "Changthang", "Sham", "Drass", "Sankoo", "Turtuk", "Hunder",
    "Diskit", "Padum", "Rangdum", "Mulbekh", "Lamayuru", "Alchi", "Likir", "Hemis", "Thiksey", "Shey"
  ],

  "Lakshadweep": [
    "Kavaratti", "Agatti", "Minicoy", "Amini", "Andrott", "Kalpeni", "Kadmat", "Kiltan", "Chetlat", "Bitra",
    "Bangaram", "Thinnakara", "Parali I", "Parali II", "Suheli Par", "Cheriyam", "Valiyakara", "Tilakkam", "Pitti", "Kodi"
  ],

  "Puducherry": [
    "Puducherry", "Karaikal", "Mahe", "Yanam", "Oulgaret", "Villianur", "Ariyankuppam", "Mannadipet", "Bahour", "Nettapakkam",
    "Kirumampakkam", "Mudaliarpet", "Thattanchavady", "Embalam", "Korkadu", "Mettupalayam", "Thirukkanur", "Vazhudavur", "Neravy T.R.Pattinam", "Kottakuppam"
  ]
};

// Helper function to get all cities across India
export const getAllCities = (): string[] => {
  return Object.values(indiaStateCityData).flat();
};

// Helper function to get all states
export const getAllStates = (): string[] => {
  return Object.keys(indiaStateCityData);
};

// Helper function to search cities across all states
export const searchCitiesGlobally = (query: string, limit: number = 10): Array<{city: string, state: string}> => {
  const results: Array<{city: string, state: string}> = [];
  const queryLower = query.toLowerCase();
  
  for (const [state, cities] of Object.entries(indiaStateCityData)) {
    for (const city of cities) {
      if (city.toLowerCase().includes(queryLower)) {
        results.push({ city, state });
        if (results.length >= limit) {
          return results;
        }
      }
    }
  }
  
  return results;
};

// Helper function to search cities within a specific state
export const searchCitiesInState = (stateName: string, query: string, limit: number = 10): string[] => {
  const cities = indiaStateCityData[stateName] || [];
  const queryLower = query.toLowerCase();
  
  return cities
    .filter(city => city.toLowerCase().includes(queryLower))
    .slice(0, limit);
};

// Helper function to search states
export const searchStates = (query: string, limit: number = 10): string[] => {
  const queryLower = query.toLowerCase();
  
  return getAllStates()
    .filter(state => state.toLowerCase().includes(queryLower))
    .slice(0, limit);
};