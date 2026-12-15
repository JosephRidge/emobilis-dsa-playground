// Real data: KNBS 2019 Kenya Population and Housing Census (via TidyTuesday 2021-01-19).
// Outlier flags use the 1.5 x IQR rule, computed with pandas.
export const CENSUS_ROUNDS = [
 {
  "title": "Average household size",
  "unit": "people per household",
  "q1": 3.5,
  "q3": 4.65,
  "low": 1.77,
  "high": 6.38,
  "points": [
   {
    "county": "Mombasa",
    "value": 3.1,
    "outlier": false
   },
   {
    "county": "Kwale",
    "value": 5.0,
    "outlier": false
   },
   {
    "county": "Kilifi",
    "value": 4.8,
    "outlier": false
   },
   {
    "county": "Tana River",
    "value": 4.6,
    "outlier": false
   },
   {
    "county": "Lamu",
    "value": 3.7,
    "outlier": false
   },
   {
    "county": "Taita/Taveta",
    "value": 3.5,
    "outlier": false
   },
   {
    "county": "Garissa",
    "value": 5.9,
    "outlier": false
   },
   {
    "county": "Wajir",
    "value": 6.1,
    "outlier": false
   },
   {
    "county": "Mandera",
    "value": 6.9,
    "outlier": true
   },
   {
    "county": "Marsabit",
    "value": 5.8,
    "outlier": false
   },
   {
    "county": "Isiolo",
    "value": 4.6,
    "outlier": false
   },
   {
    "county": "Meru",
    "value": 3.6,
    "outlier": false
   },
   {
    "county": "Tharaka-Nithi",
    "value": 3.6,
    "outlier": false
   },
   {
    "county": "Embu",
    "value": 3.3,
    "outlier": false
   },
   {
    "county": "Kitui",
    "value": 4.3,
    "outlier": false
   },
   {
    "county": "Machakos",
    "value": 3.5,
    "outlier": false
   },
   {
    "county": "Makueni",
    "value": 4.0,
    "outlier": false
   },
   {
    "county": "Nyandarua",
    "value": 3.5,
    "outlier": false
   },
   {
    "county": "Nyeri",
    "value": 3.0,
    "outlier": false
   },
   {
    "county": "Kirinyaga",
    "value": 3.0,
    "outlier": false
   },
   {
    "county": "Murang'a",
    "value": 3.3,
    "outlier": false
   },
   {
    "county": "Kiambu",
    "value": 3.0,
    "outlier": false
   },
   {
    "county": "Turkana",
    "value": 5.6,
    "outlier": false
   },
   {
    "county": "West Pokot",
    "value": 5.3,
    "outlier": false
   },
   {
    "county": "Samburu",
    "value": 4.7,
    "outlier": false
   },
   {
    "county": "Trans Nzoia",
    "value": 4.4,
    "outlier": false
   },
   {
    "county": "Uasin Gishu",
    "value": 3.8,
    "outlier": false
   },
   {
    "county": "Elgeyo/Marakwet",
    "value": 4.5,
    "outlier": false
   },
   {
    "county": "Nandi",
    "value": 4.4,
    "outlier": false
   },
   {
    "county": "Baringo",
    "value": 4.7,
    "outlier": false
   },
   {
    "county": "Laikipia",
    "value": 3.4,
    "outlier": false
   },
   {
    "county": "Nakuru",
    "value": 3.5,
    "outlier": false
   },
   {
    "county": "Narok",
    "value": 4.8,
    "outlier": false
   },
   {
    "county": "Kajiado",
    "value": 3.5,
    "outlier": false
   },
   {
    "county": "Kericho",
    "value": 4.4,
    "outlier": false
   },
   {
    "county": "Bomet",
    "value": 4.7,
    "outlier": false
   },
   {
    "county": "Kakamega",
    "value": 4.3,
    "outlier": false
   },
   {
    "county": "Vihiga",
    "value": 4.1,
    "outlier": false
   },
   {
    "county": "Bungoma",
    "value": 4.6,
    "outlier": false
   },
   {
    "county": "Busia",
    "value": 4.5,
    "outlier": false
   },
   {
    "county": "Siaya",
    "value": 3.9,
    "outlier": false
   },
   {
    "county": "Kisumu",
    "value": 3.8,
    "outlier": false
   },
   {
    "county": "Homa Bay",
    "value": 4.3,
    "outlier": false
   },
   {
    "county": "Migori",
    "value": 4.6,
    "outlier": false
   },
   {
    "county": "Kisii",
    "value": 4.1,
    "outlier": false
   },
   {
    "county": "Nyamira",
    "value": 4.0,
    "outlier": false
   },
   {
    "county": "Nairobi",
    "value": 2.9,
    "outlier": false
   }
  ]
 },
 {
  "title": "County population",
  "unit": "people",
  "q1": 605199.5,
  "q3": 1147078.0,
  "low": -207618.25,
  "high": 1959895.75,
  "points": [
   {
    "county": "Mombasa",
    "value": 1190987,
    "outlier": false
   },
   {
    "county": "Kwale",
    "value": 858748,
    "outlier": false
   },
   {
    "county": "Kilifi",
    "value": 1440958,
    "outlier": false
   },
   {
    "county": "Tana River",
    "value": 314710,
    "outlier": false
   },
   {
    "county": "Lamu",
    "value": 141909,
    "outlier": false
   },
   {
    "county": "Taita/Taveta",
    "value": 335747,
    "outlier": false
   },
   {
    "county": "Garissa",
    "value": 835482,
    "outlier": false
   },
   {
    "county": "Wajir",
    "value": 775302,
    "outlier": false
   },
   {
    "county": "Mandera",
    "value": 862079,
    "outlier": false
   },
   {
    "county": "Marsabit",
    "value": 447150,
    "outlier": false
   },
   {
    "county": "Isiolo",
    "value": 267997,
    "outlier": false
   },
   {
    "county": "Meru",
    "value": 1535635,
    "outlier": false
   },
   {
    "county": "Tharaka-Nithi",
    "value": 391303,
    "outlier": false
   },
   {
    "county": "Embu",
    "value": 604769,
    "outlier": false
   },
   {
    "county": "Kitui",
    "value": 1130134,
    "outlier": false
   },
   {
    "county": "Machakos",
    "value": 1414022,
    "outlier": false
   },
   {
    "county": "Makueni",
    "value": 977015,
    "outlier": false
   },
   {
    "county": "Nyandarua",
    "value": 636002,
    "outlier": false
   },
   {
    "county": "Nyeri",
    "value": 752695,
    "outlier": false
   },
   {
    "county": "Kirinyaga",
    "value": 605630,
    "outlier": false
   },
   {
    "county": "Murang'a",
    "value": 1053059,
    "outlier": false
   },
   {
    "county": "Kiambu",
    "value": 2402834,
    "outlier": true
   },
   {
    "county": "Turkana",
    "value": 922210,
    "outlier": false
   },
   {
    "county": "West Pokot",
    "value": 618867,
    "outlier": false
   },
   {
    "county": "Samburu",
    "value": 307957,
    "outlier": false
   },
   {
    "county": "Trans Nzoia",
    "value": 985333,
    "outlier": false
   },
   {
    "county": "Uasin Gishu",
    "value": 1152671,
    "outlier": false
   },
   {
    "county": "Elgeyo/Marakwet",
    "value": 453403,
    "outlier": false
   },
   {
    "county": "Nandi",
    "value": 883634,
    "outlier": false
   },
   {
    "county": "Baringo",
    "value": 662760,
    "outlier": false
   },
   {
    "county": "Laikipia",
    "value": 513879,
    "outlier": false
   },
   {
    "county": "Nakuru",
    "value": 2142667,
    "outlier": true
   },
   {
    "county": "Narok",
    "value": 1149379,
    "outlier": false
   },
   {
    "county": "Kajiado",
    "value": 1107296,
    "outlier": false
   },
   {
    "county": "Kericho",
    "value": 896863,
    "outlier": false
   },
   {
    "county": "Bomet",
    "value": 873023,
    "outlier": false
   },
   {
    "county": "Kakamega",
    "value": 1861332,
    "outlier": false
   },
   {
    "county": "Vihiga",
    "value": 587189,
    "outlier": false
   },
   {
    "county": "Bungoma",
    "value": 1663898,
    "outlier": false
   },
   {
    "county": "Busia",
    "value": 886856,
    "outlier": false
   },
   {
    "county": "Siaya",
    "value": 989708,
    "outlier": false
   },
   {
    "county": "Kisumu",
    "value": 1144777,
    "outlier": false
   },
   {
    "county": "Homa Bay",
    "value": 1125823,
    "outlier": false
   },
   {
    "county": "Migori",
    "value": 1108950,
    "outlier": false
   },
   {
    "county": "Kisii",
    "value": 1260509,
    "outlier": false
   },
   {
    "county": "Nyamira",
    "value": 603051,
    "outlier": false
   },
   {
    "county": "Nairobi",
    "value": 4337080,
    "outlier": true
   }
  ]
 },
 {
  "title": "Sex ratio",
  "unit": "males per 100 females",
  "q1": 95.43,
  "q3": 100.36,
  "low": 88.04,
  "high": 107.75,
  "points": [
   {
    "county": "Mombasa",
    "value": 102.0,
    "outlier": false
   },
   {
    "county": "Kwale",
    "value": 96.3,
    "outlier": false
   },
   {
    "county": "Kilifi",
    "value": 93.9,
    "outlier": false
   },
   {
    "county": "Tana River",
    "value": 100.7,
    "outlier": false
   },
   {
    "county": "Lamu",
    "value": 112.2,
    "outlier": true
   },
   {
    "county": "Taita/Taveta",
    "value": 103.6,
    "outlier": false
   },
   {
    "county": "Garissa",
    "value": 120.0,
    "outlier": true
   },
   {
    "county": "Wajir",
    "value": 113.5,
    "outlier": true
   },
   {
    "county": "Mandera",
    "value": 100.6,
    "outlier": false
   },
   {
    "county": "Marsabit",
    "value": 112.6,
    "outlier": true
   },
   {
    "county": "Isiolo",
    "value": 108.6,
    "outlier": true
   },
   {
    "county": "Meru",
    "value": 98.7,
    "outlier": false
   },
   {
    "county": "Tharaka-Nithi",
    "value": 97.2,
    "outlier": false
   },
   {
    "county": "Embu",
    "value": 99.9,
    "outlier": false
   },
   {
    "county": "Kitui",
    "value": 93.5,
    "outlier": false
   },
   {
    "county": "Machakos",
    "value": 99.9,
    "outlier": false
   },
   {
    "county": "Makueni",
    "value": 98.3,
    "outlier": false
   },
   {
    "county": "Nyandarua",
    "value": 97.5,
    "outlier": false
   },
   {
    "county": "Nyeri",
    "value": 97.3,
    "outlier": false
   },
   {
    "county": "Kirinyaga",
    "value": 97.9,
    "outlier": false
   },
   {
    "county": "Murang'a",
    "value": 98.4,
    "outlier": false
   },
   {
    "county": "Kiambu",
    "value": 96.5,
    "outlier": false
   },
   {
    "county": "Turkana",
    "value": 106.5,
    "outlier": false
   },
   {
    "county": "West Pokot",
    "value": 97.7,
    "outlier": false
   },
   {
    "county": "Samburu",
    "value": 102.1,
    "outlier": false
   },
   {
    "county": "Trans Nzoia",
    "value": 97.6,
    "outlier": false
   },
   {
    "county": "Uasin Gishu",
    "value": 99.6,
    "outlier": false
   },
   {
    "county": "Elgeyo/Marakwet",
    "value": 100.1,
    "outlier": false
   },
   {
    "county": "Nandi",
    "value": 99.3,
    "outlier": false
   },
   {
    "county": "Baringo",
    "value": 101.8,
    "outlier": false
   },
   {
    "county": "Laikipia",
    "value": 100.1,
    "outlier": false
   },
   {
    "county": "Nakuru",
    "value": 99.3,
    "outlier": false
   },
   {
    "county": "Narok",
    "value": 100.0,
    "outlier": false
   },
   {
    "county": "Kajiado",
    "value": 99.4,
    "outlier": false
   },
   {
    "county": "Kericho",
    "value": 99.9,
    "outlier": false
   },
   {
    "county": "Bomet",
    "value": 98.4,
    "outlier": false
   },
   {
    "county": "Kakamega",
    "value": 92.4,
    "outlier": false
   },
   {
    "county": "Vihiga",
    "value": 92.6,
    "outlier": false
   },
   {
    "county": "Bungoma",
    "value": 94.6,
    "outlier": false
   },
   {
    "county": "Busia",
    "value": 91.2,
    "outlier": false
   },
   {
    "county": "Siaya",
    "value": 90.4,
    "outlier": false
   },
   {
    "county": "Kisumu",
    "value": 94.3,
    "outlier": false
   },
   {
    "county": "Homa Bay",
    "value": 91.1,
    "outlier": false
   },
   {
    "county": "Migori",
    "value": 92.4,
    "outlier": false
   },
   {
    "county": "Kisii",
    "value": 91.6,
    "outlier": false
   },
   {
    "county": "Nyamira",
    "value": 92.5,
    "outlier": false
   },
   {
    "county": "Nairobi",
    "value": 99.5,
    "outlier": false
   }
  ]
 }
]
