export type LocationData = {
    [state: string]: {
        [district: string]: string[];
    };
};

export const LOCATION_DATA: LocationData = {
    "Maharashtra": {
        "Pune": ["Pune Mandi", "Manchar", "Khed", "Junnar", "Baramati"],
        "Nashik": ["Nashik Mandi", "Lasalgaon", "Pimpalgaon", "Sinnar", "Yeola"],
        "Ahmednagar": ["Ahmednagar Mandi", "Rahata", "Kopargaon", "Shrirampur"],
        "Solapur": ["Solapur Mandi", "Pandharpur", "Barshi", "Akluj"],
        "Satara": ["Satara Mandi", "Karad", "Phaltan", "Wai"],
        "Aurangabad": ["Aurangabad Mandi", "Paithan", "Gangapur", "Vaijapur"],
        "Nagpur": ["Nagpur Mandi", "Kamptee", "Katol", "Kalmeshwar"]
    },
    "Punjab": {
        "Ludhiana": ["Ludhiana Mandi", "Khanna", "Jagraon", "Samrala"],
        "Amritsar": ["Amritsar Mandi", "Ajnala", "Baba Bakala", "Majitha"],
        "Jalandhar": ["Jalandhar Mandi", "Phillaur", "Nakodar", "Shahkot"],
        "Patiala": ["Patiala Mandi", "Nabha", "Rajpura", "Samana"],
        "Bathinda": ["Bathinda Mandi", "Rampura Phul", "Talwandi Sabo", "Maur"]
    },
    "Uttar Pradesh": {
        "Lucknow": ["Lucknow Mandi", "Malihabad", "Mohanlalganj"],
        "Kanpur": ["Kanpur Mandi", "Bilhaur", "Ghatampur"],
        "Varanasi": ["Varanasi Mandi", "Pindra", "Raja Talab"],
        "Agra": ["Agra Mandi", "Fatehabad", "Kheragarh"],
        "Meerut": ["Meerut Mandi", "Mawana", "Sardhana"]
    },
    "Madhya Pradesh": {
        "Indore": ["Indore Mandi", "Mhow", "Sanwer", "Depalpur"],
        "Bhopal": ["Bhopal Mandi", "Berasia"],
        "Ujjain": ["Ujjain Mandi", "Badnagar", "Mahidpur", "Nagda"],
        "Jabalpur": ["Jabalpur Mandi", "Patan", "Sihora", "Panagar"],
        "Ratlam": ["Ratlam Mandi"]
    },
    "Gujarat": {
        "Ahmedabad": ["Ahmedabad Mandi", "Sanand", "Dholka", "Viramgam"],
        "Surat": ["Surat Mandi", "Olpad", "Mangrol"],
        "Rajkot": ["Rajkot Mandi", "Gondal", "Jetpur", "Dhoraji"],
        "Vadodara": ["Vadodara Mandi", "Padra", "Karjan"]
    },
    "Rajasthan": {
        "Jaipur": ["Jaipur Mandi", "Chomu", "Phulera", "Kotputli"],
        "Jodhpur": ["Jodhpur Mandi", "Bilara", "Osian"],
        "Kota": ["Kota Mandi", "Ramganj Mandi", "Sangod"],
        "Alwar": ["Alwar Mandi", "Khairthal", "Rajgarh"]
    },
    "Karnataka": {
        "Bangalore": ["Bangalore Mandi", "Yeshwanthpur", "K.R. Puram"],
        "Mysore": ["Mysore Mandi", "Nanjangud", "Hunsur"],
        "Belgaum": ["Belgaum Mandi", "Athani", "Gokak"],
        "Hubli": ["Hubli Mandi", "Dharwad", "Kalghatgi"]
    },
    "Haryana": {
        "Karnal": ["Karnal Mandi", "Assandh", "Gharaunda", "Nilokheri"],
        "Hisar": ["Hisar Mandi", "Hansi", "Barwala"],
        "Ambala": ["Ambala Mandi", "Barara", "Naraingarh"],
        "Kurukshetra": ["Kurukshetra Mandi", "Pehowa", "Shahabad"]
    }
};
