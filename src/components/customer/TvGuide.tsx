import React, { useState } from 'react';
import { Tv, X } from 'lucide-react';
import { TvChannel } from '../../types';

// (Populate this full list with your channel objects including category + language)
const allChannels: TvChannel[] = [
  { number: 133, name: 'Shemaroo Umang', category: 'Entertainment', language: 'Hindi' },
  { number: 141, name: 'EZMall', category: 'Lifestyle', language: 'Hindi' },
  { number: 142, name: 'E 24', category: 'Music', language: 'Hindi' },
  { number: 143, name: 'SUN NEO', category: 'GEC', language: 'Hindi' },
  { number: 157, name: 'DD Shimla', category: 'Entertainment', language: 'Hindi' },
  { number: 178, name: 'TV5 MONDE ASIA', category: 'Info', language: 'English' },
  { number: 220, name: 'CHUMBAK TV', category: 'Movies', language: 'Hindi' },
  { number: 221, name: 'WOW Cinema One', category: 'Movies', language: 'Hindi' },
  { number: 223, name: 'BFLIX MOVIES', category: 'Movies', language: 'Hindi' },
  { number: 226, name: 'Colors Cineplex Superhits', category: 'Colors', language: 'Hindi' },
  { number: 229, name: 'COLORS CINEPLEX BOLLYWOOD', category: 'Colors', language: 'Hindi' },
  { number: 231, name: 'B4U Kadak', category: 'Movies', language: 'Hindi' },
  { number: 234, name: 'Goldmines Bollywood', category: 'Movies', language: 'Hindi' },
  { number: 236, name: 'B4U MOVIES', category: 'Movies', language: 'Hindi' },
  { number: 237, name: 'ALL TIME MOVIES', category: 'Movies', language: 'Hindi' },
  { number: 238, name: 'Goldmines Movies', category: 'Movies', language: 'Hindi' },
  { number: 240, name: 'MH One Dil Se', category: 'Movies', language: 'Hindi' },
  { number: 307, name: 'SPORTS18-2', category: 'Sports', language: 'Hindi' },
  { number: 308, name: 'SPORTS18-3', category: 'Sports', language: 'English' },
  { number: 309, name: 'ABP NEWS', category: 'News', language: 'Hindi' },
  { number: 313, name: 'AAJ TAK', category: 'News', language: 'Hindi' },
  { number: 315, name: 'INDIA TV', category: 'News', language: 'Hindi' },
  { number: 316, name: 'R Bharat', category: 'News', language: 'Hindi' },
  { number: 317, name: 'NDTV India', category: 'News', language: 'Hindi' },
  { number: 318, name: 'News18 India', category: 'Colors', language: 'Hindi' },
  { number: 320, name: 'TV9 Bharatvarsh', category: 'News', language: 'Hindi' },
  { number: 321, name: 'News Nation', category: 'News', language: 'Hindi' },
  { number: 322, name: 'Good News Today', category: 'News', language: 'Hindi' },
  { number: 323, name: 'Times Now Navbharat', category: 'News', language: 'Hindi' },
  { number: 325, name: 'News 24', category: 'News', language: 'Hindi' },
  { number: 326, name: 'News India 24x7', category: 'News', language: 'Hindi' },
  { number: 327, name: 'Bharat Express', category: 'News', language: 'Hindi' },
  { number: 328, name: 'India Daily Live', category: 'News', language: 'Hindi' },
  { number: 333, name: 'BHARAT UPDATE', category: 'News', language: 'Hindi' },
  { number: 337, name: 'News18 Uttar Pradesh Uttarakhand', category: 'Colors', language: 'Hindi' },
  { number: 339, name: 'AMV NETWORK', category: 'News', language: 'Hindi' },
  { number: 342, name: 'IBC 24', category: 'News', language: 'Hindi' },
  { number: 345, name: 'NDTV MPCG', category: 'News', language: 'Hindi' },
  { number: 346, name: 'Desh News', category: 'News', language: 'Hindi' },
  { number: 347, name: 'Khabar Fast', category: 'News', language: 'Hindi' },
  { number: 348, name: 'VIP News', category: 'News', language: 'Hindi' },
  { number: 350, name: 'News 1 India', category: 'News', language: 'Hindi' },
  { number: 352, name: 'Hindi Khabar @FREE', category: 'News', language: 'Hindi' },
  { number: 353, name: 'Network 10', category: 'News', language: 'Hindi' },
  { number: 354, name: 'KHABRAIN ABHI TAK', category: 'News', language: 'Hindi' },
  { number: 355, name: 'JAN TV', category: 'News', language: 'Hindi' },
  { number: 356, name: 'ANB News', category: 'News', language: 'Hindi' },
  { number: 358, name: 'News State UP UK', category: 'News', language: 'Hindi' },
  { number: 359, name: 'NDTV Rajasthan', category: 'News', language: 'Hindi' },
  { number: 360, name: 'NEWS STATE MADHYA PRADESH CHHATTISGARH', category: 'News', language: 'Hindi' },
  { number: 361, name: 'FIRST INDIA NEWS RAJASTHAN', category: 'News', language: 'Hindi' },
  { number: 362, name: 'Bharat Samachar', category: 'News', language: 'Hindi' },
  { number: 363, name: 'Janta TV', category: 'News', language: 'Hindi' },
  { number: 364, name: 'Sudarshan News', category: 'News', language: 'Hindi' },
  { number: 365, name: 'Bansal News', category: 'News', language: 'Hindi' },
  { number: 366, name: 'INH 24X7', category: 'News', language: 'Hindi' },
  { number: 368, name: 'News24 MPCG', category: 'News', language: 'Hindi' },
  { number: 373, name: 'Bharat 24', category: 'News', language: 'Hindi' },
  { number: 374, name: 'Total Tv', category: 'News', language: 'Hindi' },
  { number: 376, name: 'IND24', category: 'News', language: 'Hindi' },
  { number: 379, name: 'ANAADI TV', category: 'News', language: 'Hindi' },
  { number: 380, name: 'VERTENT SAMACHAR PLUS', category: 'News', language: 'Hindi' },
  { number: 381, name: 'Public First', category: 'News', language: 'Hindi' },
  { number: 382, name: 'Vistaar News', category: 'News', language: 'Hindi' },
  { number: 383, name: 'INDIA SUPERFAST', category: 'News', language: 'Hindi' },
  { number: 390, name: 'CNN News 18', category: 'Colors', language: 'English' },
  { number: 393, name: 'Republic TV', category: 'News', language: 'English' },
  { number: 404, name: 'RT', category: 'News', language: 'English' },
  { number: 405, name: 'FRANCE 24', category: 'News', language: 'OTH' },
  { number: 443, name: 'SANSAD TV-RAJYA SABHA', category: 'Info', language: 'Hindi' },
  { number: 466, name: 'ETV BAL BHARAT', category: 'Kids', language: 'Hindi' },
  { number: 484, name: '9X MUSIC', category: 'Music', language: 'Hindi' },
  { number: 486, name: 'B4U MUSIC', category: 'Music', language: 'Hindi' },
  { number: 488, name: 'Masti', category: 'Music', language: 'Hindi' },
  { number: 492, name: '9X Jalwa', category: 'Music', language: 'Hindi' },
  { number: 494, name: 'Showbox', category: 'Epic', language: 'Hindi' },
  { number: 525, name: 'SUN MARATHI', category: 'News', language: 'Marathi' },
  { number: 526, name: 'Sun Marathi HD', category: 'Movies', language: 'Marathi' },
  { number: 529, name: 'Shemaroo Marathibana', category: 'Marathi', language: 'Marathi' },
  { number: 530, name: 'FAKT MARATHI', category: 'Marathi', language: 'Marathi' },
  { number: 534, name: 'ABP MAJHA', category: 'Marathi', language: 'Marathi' },
  { number: 535, name: 'SAAM TV', category: 'Marathi', language: 'Marathi' },
  { number: 537, name: 'News 18 Lokmat', category: 'Colors', language: 'Marathi' },
  { number: 539, name: 'TV9 MARATHI', category: 'Marathi', language: 'Marathi' },
  { number: 540, name: 'Lokshahi', category: 'News', language: 'Marathi' },
  { number: 541, name: 'PUDHARI NEWS', category: 'News', language: 'Marathi' },
  { number: 545, name: 'MAIBOLI', category: 'Music', language: 'Marathi' },
  { number: 546, name: 'Sangeet Marathi', category: 'Music', language: 'Marathi' },
  { number: 555, name: 'PTC Punjabi', category: 'Punjabi', language: 'Punjabi' },
  { number: 556, name: 'Zee Punjabi', category: 'Punjabi', language: 'Punjabi' },
  { number: 557, name: 'CHARDIKLA TIMETV', category: 'Punjabi', language: 'Punjabi' },
  { number: 559, name: 'Tabbar Hits', category: 'Punjabi', language: 'Punjabi' },
  { number: 560, name: 'PTC Punjabi Gold', category: 'Punjabi', language: 'Punjabi' },
  { number: 561, name: 'Pitaara TV', category: 'Punjabi', language: 'Punjabi' },
  { number: 563, name: 'PTC NEWS', category: 'Punjabi', language: 'Punjabi' },
  { number: 565, name: 'Living India News', category: 'News', language: 'Punjabi' },
  { number: 567, name: 'Daily Post @ FREE', category: 'News', language: 'Punjabi' },
  { number: 568, name: 'WPN WORLD PUNJABI', category: 'News', language: 'Punjabi' },
  { number: 569, name: '9X TASHAN', category: 'Punjabi', language: 'Punjabi' },
  { number: 570, name: 'Balle Balle', category: 'Punjabi', language: 'Punjabi' },
  { number: 571, name: 'PUNJABI HITS', category: 'Punjabi', language: 'Punjabi' },
  { number: 572, name: 'PTC Chak de', category: 'Punjabi', language: 'Punjabi' },
  { number: 573, name: 'PTC Music', category: 'Punjabi', language: 'Punjabi' },
  { number: 574, name: 'PTC Simran', category: 'Punjabi', language: 'Punjabi' },
  { number: 575, name: 'MH 1', category: 'Punjabi', language: 'Punjabi' },
  { number: 583, name: 'TV9 GUJRATI', category: 'Gujarati', language: 'Gujarati' },
  { number: 585, name: 'VTV GUJARATI', category: 'Gujarati', language: 'Gujarati' },
  { number: 586, name: 'Sandesh News', category: 'Gujarati', language: 'Gujarati' },
  { number: 588, name: 'ABP Asmita', category: 'Gujarati', language: 'Gujarati' },
  { number: 590, name: 'Gujarat First', category: 'News', language: 'Gujarati' },
  { number: 591, name: 'GS TV', category: 'News', language: 'Gujarati' },
  { number: 604, name: 'Kanak News', category: 'Oriya', language: 'Oriya' },
  { number: 605, name: 'Kalinga TV', category: 'Oriya', language: 'Oriya' },
  { number: 607, name: 'OTV', category: 'Oriya', language: 'Oriya' },
  { number: 609, name: 'ARGUS', category: 'Oriya', language: 'Oriya' },
  { number: 610, name: 'MBC TV', category: 'News', language: 'Oriya' },
  { number: 611, name: 'Nandighosha TV', category: 'News', language: 'Oriya' },
  { number: 612, name: 'News7', category: 'News', language: 'Oriya' },
  { number: 624, name: 'Tehzeeb TV', category: 'Urdu', language: 'Urdu' },
  { number: 628, name: 'MUNSIF TV', category: 'News', language: 'Urdu' },
  { number: 629, name: 'Gulistan News', category: 'Urdu', language: 'Urdu' },
  { number: 630, name: 'PEAR TV @ FREE', category: 'Movies', language: 'Assamese' },
  { number: 631, name: 'Spondan', category: 'Assamese', language: 'Assamese' },
  { number: 632, name: 'RENGONI', category: 'Assamese', language: 'Assamese' },
  { number: 633, name: 'RANG', category: 'Assamese', language: 'Assamese' },
  { number: 634, name: 'Jonack', category: 'Assamese', language: 'Assamese' },
  { number: 635, name: 'Ramdhenu TV', category: 'Assamese', language: 'Assamese' },
  { number: 636, name: 'Pratham Khabar 24X7', category: 'Assamese', language: 'Assamese' },
  { number: 637, name: 'ND24-NEWSDAILY.IN', category: 'Assamese', language: 'Assamese' },
  { number: 638, name: 'PRAG', category: 'Assamese', language: 'Assamese' },
  { number: 639, name: 'Pratidin Time', category: 'Assamese', language: 'Assamese' },
  { number: 641, name: 'NEWS LIVE', category: 'Assamese', language: 'Assamese' },
  { number: 642, name: 'Nk Tv Plus', category: 'Assamese', language: 'Assamese' },
  { number: 643, name: 'DY365', category: 'Assamese', language: 'Assamese' },
  { number: 644, name: 'Assam Talks', category: 'Assamese', language: 'Assamese' },
  { number: 645, name: 'North East Live', category: 'Assamese', language: 'Assamese' },
  { number: 646, name: 'NB News', category: 'Assamese', language: 'Assamese' },
  { number: 647, name: 'DD Shillong', category: 'News', language: 'Assamese' },
  { number: 648, name: 'DD Imphal', category: 'Assamese', language: 'Assamese' },
  { number: 649, name: 'DD Arunprabha', category: 'Assamese', language: 'Assamese' },
  { number: 650, name: 'HORNBILL TV', category: 'Assamese', language: 'Assamese' },
  { number: 655, name: 'DABANGG', category: 'Bhojpuri', language: 'Bhojpuri' },
  { number: 658, name: 'RAFTAAR MEDIA', category: 'News', language: 'Hindi' },
  { number: 661, name: 'BHOJPURI CINEMA TV', category: 'Bhojpuri', language: 'Bhojpuri' },
  { number: 662, name: 'B4U Bhojpuri', category: 'Bhojpuri', language: 'Bhojpuri' },
  { number: 663, name: 'Zee Biskope', category: 'Movies', language: 'Bhojpuri' },
  { number: 675, name: 'Prarthana Bhawan', category: 'Devotional', language: 'Hindi' },
  { number: 676, name: 'JINVANI', category: 'Devotional', language: 'Hindi' },
  { number: 677, name: 'Sadhna TV', category: 'News', language: 'Hindi' },
  { number: 678, name: 'Peace Of Mind', category: 'Devotional', language: 'Hindi' },
  { number: 679, name: 'Sri Sankara', category: 'Tamil', language: 'Tamil' },
  { number: 681, name: 'AASTHA', category: 'Devotional', language: 'Hindi' },
  { number: 682, name: 'Sanskar', category: 'Devotional', language: 'Hindi' },
  { number: 683, name: 'MH1 SHRADHA', category: 'Devotional', language: 'Hindi' },
  { number: 685, name: 'Paras Gold One', category: 'Devotional', language: 'Hindi' },
  { number: 686, name: 'CHANNEL WIN', category: 'Urdu', language: 'Urdu' },
  { number: 687, name: 'Dharm Sandesh', category: 'Devotional', language: 'Hindi' },
  { number: 688, name: 'DIVYA TV', category: 'Devotional', language: 'Hindi' },
  { number: 689, name: 'Ishwar TV', category: 'Devotional', language: 'Hindi' },
  { number: 690, name: 'Sarv Dharam Sangam', category: 'Devotional', language: 'Hindi' },
  { number: 692, name: 'Shubh TV', category: 'Devotional', language: 'Hindi' },
  { number: 694, name: 'SHUBHSANDESH TV', category: 'Devotional', language: 'Hindi' },
  { number: 695, name: 'Goodnews TV', category: 'Devotional', language: 'English' },
  { number: 698, name: 'Subharti', category: 'Devotional', language: 'Hindi' },
  { number: 700, name: 'AADINATH TV', category: 'Devotional', language: 'Hindi' },
  { number: 701, name: 'Satsang', category: 'Devotional', language: 'Hindi' },
  { number: 709, name: 'RUPASHI BANGLA', category: 'Bengali', language: 'Bengali' },
  { number: 711, name: 'Sun Bangla', category: 'Bengali', language: 'Bengali' },
  { number: 712, name: 'AAKASH Aath', category: 'Bengali', language: 'Bengali' },
  { number: 715, name: 'Enterr 10 Bangla', category: 'Bengali', language: 'Bengali' },
  { number: 716, name: 'Rongeen Tv', category: 'Entertainment', language: 'Bengali' },
  { number: 722, name: 'Khushboo Bangla @ FREE', category: 'Movies', language: 'Bengali' },
  { number: 724, name: 'ABP ANANDA', category: 'Bengali', language: 'Bengali' },
  { number: 727, name: 'NEWS TIME BANGLA', category: 'Bengali', language: 'Bengali' },
  { number: 729, name: 'TV9 BANGLA', category: 'Bengali', language: 'Bengali' },
  { number: 730, name: 'R. BANGLA', category: 'News', language: 'Bengali' },
  { number: 735, name: 'Dhoom Music', category: 'Bengali', language: 'Bengali' },
  { number: 736, name: 'Sangeet Bangla', category: 'Music', language: 'Bengali' },
  { number: 740, name: 'DD Tripura', category: 'Info', language: 'Bengali' },
  { number: 753, name: 'Puthu Yugam', category: 'Tamil', language: 'Tamil' },
  { number: 761, name: 'Tamil Naaptol', category: 'Lifestyle', language: 'Tamil' },
  { number: 766, name: 'POLIMER', category: 'Tamil', language: 'Tamil' },
  { number: 771, name: 'Vasanth', category: 'Entertainment', language: 'Tamil' },
  { number: 776, name: 'Vendhar TV', category: 'Entertainment', language: 'Tamil' },
  { number: 778, name: 'THANTI ONE', category: 'GEC', language: 'Tamil' },
  { number: 784, name: 'Puthiya Thalaimurai', category: 'Tamil', language: 'Tamil' },
  { number: 787, name: 'Polimer News', category: 'Tamil', language: 'Tamil' },
  { number: 788, name: 'Thanti Tv', category: 'Tamil', language: 'Tamil' },
  { number: 792, name: 'SATHIYAMTV', category: 'Tamil', language: 'Tamil' },
  { number: 795, name: 'News Tamil 24X7', category: 'News', language: 'Tamil' },
  { number: 796, name: 'MALAI MURASU SEITHIKAL', category: 'News', language: 'Tamil' },
  { number: 804, name: 'SONY SPORTS TEN 4 Rs 17', category: 'Sports', language: 'Tamil' },
  { number: 812, name: '7S Music', category: 'Music', language: 'Tamil' },
  { number: 814, name: 'Aaseervatham TV', category: 'Tamil', language: 'Tamil' },
  { number: 815, name: 'ANGEL TV', category: 'Tamil', language: 'Tamil' },
  { number: 816, name: 'Madha TV', category: 'Tamil', language: 'Tamil' },
  { number: 817, name: 'Nambikkai TV', category: 'Tamil', language: 'Tamil' },
  { number: 819, name: 'SVBC2', category: 'Devotional', language: 'Tamil' },
  { number: 823, name: 'SAI TV', category: 'Devotional', language: 'Tamil' },
  { number: 830, name: 'Mazhavil Manorma', category: 'Malayalam', language: 'Malayalam' },
  { number: 834, name: 'Kairali TV', category: 'Malayalam', language: 'Malayalam' },
  { number: 836, name: 'Amrita TV', category: 'Malayalam', language: 'Malayalam' },
  { number: 837, name: 'Kairali WE', category: 'Malayalam', language: 'Malayalam' },
  { number: 839, name: 'KAUMUDY TV', category: 'Malayalam', language: 'Malayalam' },
  { number: 842, name: 'Malayalam Naaptol', category: 'Lifestyle', language: 'Malayalam' },
  { number: 849, name: 'Jai Hind', category: 'Malayalam', language: 'Malayalam' },
  { number: 850, name: 'MEDIA ONE', category: 'News', language: 'Malayalam' },
  { number: 851, name: 'Manorama News', category: 'Malayalam', language: 'Malayalam' },
  { number: 852, name: 'Asianet News', category: 'Malayalam', language: 'Malayalam' },
  { number: 853, name: 'Mathrubhumi News', category: 'Malayalam', language: 'Malayalam' },
  { number: 854, name: 'KAIRALI NEWS', category: 'Malayalam', language: 'Malayalam' },
  { number: 856, name: 'RAJ NEWS MALAYALAM', category: 'Malayalam', language: 'Malayalam' },
  { number: 857, name: 'Twenty Four', category: 'News', language: 'Malayalam' },
  { number: 858, name: 'Reporter Tv', category: 'News', language: 'Malayalam' },
  { number: 859, name: 'SHEKINAH', category: 'News', language: 'Malayalam' },
  { number: 860, name: 'News Malayalam 24x7', category: 'News', language: 'Malayalam' },
  { number: 865, name: 'RAJ MUSIX MALAYALAM', category: 'Malayalam', language: 'Malayalam' },
  { number: 868, name: 'Safari TV', category: 'Malayalam', language: 'Malayalam' },
  { number: 869, name: 'Shalom', category: 'Malayalam', language: 'Malayalam' },
  { number: 870, name: 'Goodness TV', category: 'Malayalam', language: 'Malayalam' },
  { number: 872, name: 'HARVEST TV 24X7', category: 'Malayalam', language: 'Malayalam' },
  { number: 890, name: 'Telugu Naaptol', category: 'Lifestyle', language: 'Telugu' },
  { number: 903, name: 'Studio Yuva', category: 'Movies', language: 'Telugu' },
  { number: 905, name: 'TV9 Telugu', category: 'News', language: 'Telugu' },
  { number: 906, name: 'NTV', category: 'News', language: 'Telugu' },
  { number: 907, name: 'Sakshi TV', category: 'News', language: 'Telugu' },
  { number: 908, name: 'Channel 36 UP UK', category: 'News', language: 'Telugu' },
  { number: 909, name: 'ABN TELUGU NEWS', category: 'News', language: 'Telugu' },
  { number: 910, name: 'TV5 TELUGU', category: 'News', language: 'Telugu' },
  { number: 912, name: 'V6 NEWS', category: 'News', language: 'Telugu' },
  { number: 914, name: 'T News', category: 'News', language: 'Telugu' },
  { number: 917, name: 'VANITHA', category: 'News', language: 'Telugu' },
  { number: 918, name: '10 TV', category: 'News', language: 'Telugu' },
  { number: 920, name: 'Raj News Telugu', category: 'News', language: 'Telugu' },
  { number: 921, name: 'Big Tv @ FREE', category: 'News', language: 'Telugu' },
  { number: 922, name: 'BRK NEWS', category: 'News', language: 'Telugu' },
  { number: 923, name: 'Mahaa News', category: 'News', language: 'Telugu' },
  { number: 927, name: 'HM TV', category: 'News', language: 'Telugu' },
  { number: 935, name: 'Raj Musix Telugu', category: 'News', language: 'Telugu' },
  { number: 937, name: 'Studio One Plus', category: 'Movies', language: 'Telugu' },
  { number: 940, name: 'SVBC', category: 'News', language: 'Telugu' },
  { number: 941, name: 'SUBHAVARTHA', category: 'News', language: 'Telugu' },
  { number: 942, name: 'Bhakti TV', category: 'News', language: 'Telugu' },
  { number: 943, name: 'DIVYAVANI TV', category: 'News', language: 'Telugu' },
  { number: 944, name: 'ARADANA', category: 'Devotional', language: 'Hindi' },
  { number: 945, name: 'Pyramid Meditation Channel', category: 'Devotional', language: 'Telugu' },
  { number: 946, name: 'DD Yadagiri', category: 'News', language: 'Telugu' },
  { number: 950, name: 'Calvery Tv', category: 'Devotional', language: 'Telugu' },
  { number: 966, name: 'Kannada Naaptol', category: 'Lifestyle', language: 'Kannada' },
  { number: 967, name: 'SIRIKANNADA ALL TIME', category: 'Kannada', language: 'Kannada' },
  { number: 968, name: 'Ayush TV', category: 'Entertainment', language: 'Kannada' },
  { number: 973, name: 'Public Movies', category: 'Movies', language: 'Kannada' },
  { number: 975, name: 'Zee Picchar', category: 'Movies', language: 'Kannada' },
  { number: 976, name: 'TV9 KANNADA', category: 'News', language: 'Kannada' },
  { number: 979, name: 'ASIANET SUVARNA NEWS', category: 'Kannada', language: 'Kannada' },
  { number: 980, name: 'Power Tv', category: 'News', language: 'Kannada' },
  { number: 981, name: 'Public TV', category: 'Kannada', language: 'Kannada' },
  { number: 982, name: 'News 1st', category: 'News', language: 'Kannada' },
  { number: 983, name: 'Raj News Kannada', category: 'Kannada', language: 'Kannada' },
  { number: 985, name: 'R.Kannada', category: 'Kannada', language: 'Kannada' },
  { number: 986, name: 'TV5 KANNADA', category: 'Kannada', language: 'Kannada' },
  { number: 987, name: 'Vistara News', category: 'News', language: 'Kannada' },
  { number: 996, name: 'PUBLIC MUSIC', category: 'Music', language: 'Kannada' },
];

export default function TvGuide() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const rawCategories = Array.from(new Set(allChannels.map(c => c.category)));
  const languages     = Array.from(new Set(allChannels.map(c => c.language)));
  
  const categories = rawCategories.filter(cat => !languages.includes(cat));
  
  const filtered = allChannels.filter(c => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.number.toString().includes(searchTerm);
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(c.category);
    const matchesLanguage =
      selectedLanguages.length === 0 ||
      selectedLanguages.includes(c.language);
    return matchesSearch && matchesCategory && matchesLanguage;
  });

  const toggleCategory = (cat: string) =>
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(x => x !== cat) : [...prev, cat]
    );
  const toggleLanguage = (lang: string) =>
    setSelectedLanguages(prev =>
      prev.includes(lang) ? prev.filter(x => x !== lang) : [...prev, lang]
    );

  return (
    <div className="relative flex bg-black/20 rounded-xl overflow-hidden">
      {/* Mobile: Filters Toggle Button */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="sm:hidden absolute top-5   right-8 z-20 bg-red-600 text-white px-4 py-2 rounded-md shadow-lg"
      >
        {showFilters ? 'Hide Filters' : 'Filters & Search'}
      </button>

      {/* Filters Drawer */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-black/80 p-4
          transform transition-transform duration-300 ease-in-out
          ${showFilters ? 'translate-x-0' : '-translate-x-full'}
          sm:translate-x-0 sm:relative sm:block sm:w-64
        `}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white">Filters</h3>
          {/* Close icon on mobile */}
          <button
            onClick={() => setShowFilters(false)}
            className="sm:hidden text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Search Input */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search name or #"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full p-2 rounded border border-red-800 bg-black text-white placeholder-gray-400"
          />
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-white mb-2">Category</h4>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {categories.map(cat => (
              <label
                key={cat}
                className="flex items-center text-white"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                  className="mr-2"
                />
                {cat}
              </label>
            ))}
          </div>
        </div>

        {/* Language Filter */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-2">Language</h4>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {languages.map(lang => (
              <label
                key={lang}
                className="flex items-center text-white"
              >
                <input
                  type="checkbox"
                  checked={selectedLanguages.includes(lang)}
                  onChange={() => toggleLanguage(lang)}
                  className="mr-2"
                />
                {lang}
              </label>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={`
          flex-1 p-6 transition-margin duration-300 ease-in-out
          ${showFilters ? 'sm:ml-64' : 'sm:ml-64'} /* desktop always offset */
          ${showFilters ? 'ml-64' : 'ml-0'} /* mobile offset when drawer open */
        `}
      >
        <div className="flex items-center mb-6">
          <Tv className="w-8 h-8 text-blue-500 mr-3" />
          <h2 className=" font-bold text-white">TV Channel Guide</h2>
        </div>

        <div className="space-y-4 max-h-[600px] overflow-y-auto">
          {filtered.map(channel => (
            <div
              key={channel.number}
              className="flex items-center justify-between p-4 bg-black/30 rounded-lg border border-red-900/50 hover:border-blue-500/50 transition-colors"
            >
              <div>
                <p className="font-medium text-lg text-white">{channel.name}</p>
                <p className="text-sm text-gray-400">
                  {channel.category} • {channel.language}
                </p>
              </div>
              <span className="text-2xl font-bold text-blue-500">
                {channel.number.toString().padStart(3, '0')}
              </span>
            </div>
          ))}

          {filtered.length === 0 && (
            <p className="text-center text-gray-400">
              No channels match your filters or search if wanted please request.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
