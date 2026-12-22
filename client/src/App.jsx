
import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import { LocationPicker, ReportsMap } from "./MapComponents";

const SERVER = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const API = `${SERVER}/api`;

const translations = {
  English: {
    home: "Home", login: "Login", register: "Register", logout: "Logout",
    dashboard: "Dashboard", getStarted: "Get Started", signIn: "Sign In",
    welcome: "Welcome back", createAccount: "Create your account",
    signInText: "Sign in to continue your green journey.",
    registerText: "Join your community and make a difference.",
    fullName: "Full Name", email: "Email Address", password: "Password",
    enterName: "Enter your name", enterEmail: "you@example.com",
    enterPassword: "Enter your password", create: "Create Account",
    noAccount: "Don't have an account?", haveAccount: "Already have an account?",
    smartWaste: "SMART WASTE MANAGEMENT",
    hero1: "A cleaner world", hero2: "starts with", hero3: "you.",
    heroText: "Report waste, track collection progress and help your community build a cleaner, greener tomorrow with EcoTrack.",
    growFuture: "GROW A BETTER FUTURE", smallActions: "Small actions. Greener communities.",
    techCommunity: "Technology and community action working together.",
    reportWaste: "Report Waste", reportWasteText: "Submit waste reports with photos and location details.",
    locationTracking: "Location Tracking", locationText: "Attach your current GPS coordinates to reports.",
    trackProgress: "Track Progress", progressText: "Follow reports from submission to collection.",
    joinChange: "Be part of the change.",
    joinText: "Every responsible report is a step towards a cleaner community.",
    joinEco: "Join EcoTrack", overview: "Overview", allReports: "All Reports",
    myReports: "My Reports", newReport: "New Report", analytics: "Analytics",
    notifications: "Notifications", profile: "Profile", signedIn: "Signed in as",
    adminWorkspace: "EcoTrack Administration",
    userWorkspace: "Your sustainable community workspace",
    welcomeUser: "Welcome", manageReports: "Manage Reports",
    createReport: "Create a Report", refresh: "Refresh data",
    refreshShort: "Refresh", totalReports: "Total Reports",
    pending: "Pending", inProgress: "In Progress", collected: "Collected",
    submitted: "Reports submitted", awaiting: "Awaiting action",
    handling: "Currently being handled", completed: "Completed reports",
    environmentalProgress: "Environmental Progress",
    completionRate: "Collection completion rate based on recorded reports.",
    collectedLabel: "Collected", actualData: "This dashboard uses actual report statuses. It does not estimate unverified waste weight or carbon savings.",
    recentReports: "Recent Reports", viewAll: "View all", noReports: "No reports yet.",
    wasteReports: "Waste Reports", search: "Search reports...",
    all: "All", photo: "Photo", user: "User", locationDescription: "Location / Description",
    status: "Status", tracking: "Tracking", map: "Map", actions: "Actions",
    noPhoto: "No photo", openMap: "Open map", noGPS: "No GPS",
    edit: "Edit", delete: "Delete", noResults: "No reports found.",
    editReport: "Edit Waste Report", reportTitle: "Report Waste",
    reportHelp: "Help keep your community clean. Add the location and details below.",
    wasteLocation: "Waste Location", locationPlaceholder: "Enter street, area or landmark",
    description: "Description", descriptionPlaceholder: "Describe the waste and surrounding area...",
    wastePhoto: "Waste Photo (JPG, PNG or WEBP · Max 5 MB)",
    removePhoto: "Remove photo", gps: "GPS Coordinates (Optional)",
    useLocation: "Use My Current Location", locationCaptured: "Location captured",
    allowLocation: "Allow location access in your browser to attach GPS coordinates.",
    latitude: "Latitude", longitude: "Longitude", pleaseWait: "Please wait...",
    saveChanges: "Save Changes", submitReport: "Submit Report", cancelEdit: "Cancel Edit",
    unread: "unread", noNotifications: "No notifications available.",
    statusUpdated: "Report status updated", markRead: "Mark as read",
    caughtUp: "You're all caught up!", impact: "Environmental Impact Dashboard",
    liveStats: "Live statistics calculated from the waste reports stored in EcoTrack.",
    allReportsLabel: "All Reports", completion: "Completion",
    breakdown: "Report Status Breakdown",
    verifiedData: "EcoTrack reports operational progress only. Carbon savings and waste weight are not displayed because verified measurement data is not currently available.",
    myProfile: "My Profile", name: "Name", role: "Account Role",
    footer: "Smart Waste Management · Building a greener tomorrow",
    homeTitle: "A cleaner future begins with every action.",
    required: "Please enter location and description",
    authError: "Authentication token was not returned by server",
    welcomeToast: "Welcome to EcoTrack!", logoutToast: "Logged out successfully",
    reportUpdated: "Report updated successfully",
    reportSubmitted: "Waste report submitted successfully",
    reportDeleted: "Report deleted",
    statusChanged: "Report status updated",
    confirmDelete: "Are you sure you want to delete this report?",
    badImage: "Choose a JPG, PNG or WEBP image",
    imageLarge: "Image must be smaller than 5 MB",
    geoUnsupported: "Geolocation is not supported by this browser",
    requestingLocation: "Requesting location permission...",
    locationSuccess: "Location captured successfully",
    locationDenied: "Location permission was denied",
    locationFailed: "Unable to get your location",
    loadingData: "Loading your EcoTrack data...",
    dateUnavailable: "Date unavailable",
    onlyJpg: "Only JPG, PNG and WEBP images are allowed",
    language: "Language"
  },

  Tamil: {
    home: "முகப்பு", login: "உள்நுழை", register: "பதிவு செய்", logout: "வெளியேறு",
    dashboard: "டாஷ்போர்டு", getStarted: "தொடங்கலாம்", signIn: "உள்நுழை",
    welcome: "மீண்டும் வருக", createAccount: "கணக்கை உருவாக்கு",
    signInText: "உங்கள் பசுமைப் பயணத்தைத் தொடர உள்நுழையவும்.",
    registerText: "உங்கள் சமூகத்தில் இணைந்து மாற்றத்தை உருவாக்குங்கள்.",
    fullName: "முழுப் பெயர்", email: "மின்னஞ்சல் முகவரி", password: "கடவுச்சொல்",
    enterName: "உங்கள் பெயரை உள்ளிடவும்", enterEmail: "you@example.com",
    enterPassword: "கடவுச்சொல்லை உள்ளிடவும்", create: "கணக்கை உருவாக்கு",
    noAccount: "கணக்கு இல்லையா?", haveAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
    smartWaste: "ஸ்மார்ட் கழிவு மேலாண்மை", hero1: "தூய்மையான உலகம்",
    hero2: "தொடங்குவது", hero3: "உங்களிடமிருந்து.",
    heroText: "கழிவுகளைப் புகாரளித்து, சேகரிப்பு நிலையைப் பின்தொடர்ந்து, உங்கள் சமூகத்தைத் தூய்மையாகவும் பசுமையாகவும் மாற்றுங்கள்.",
    growFuture: "சிறந்த எதிர்காலத்தை வளர்ப்போம்",
    smallActions: "சிறிய செயல்கள். பசுமையான சமூகங்கள்.",
    techCommunity: "தொழில்நுட்பமும் சமூகப் பங்களிப்பும் ஒன்றிணைகின்றன.",
    reportWaste: "கழிவுகளைப் புகாரளி",
    reportWasteText: "புகைப்படம் மற்றும் இட விவரங்களுடன் கழிவுகளைப் புகாரளிக்கவும்.",
    locationTracking: "இடம் கண்காணிப்பு",
    locationText: "உங்கள் GPS இட விவரங்களைப் புகாருடன் இணைக்கவும்.",
    trackProgress: "முன்னேற்றத்தைக் கண்காணி",
    progressText: "புகாரளித்ததிலிருந்து சேகரிப்பு வரை நிலையைப் பின்தொடரவும்.",
    joinChange: "மாற்றத்தின் ஒரு பகுதியாகுங்கள்.",
    joinText: "ஒவ்வொரு பொறுப்பான புகாரும் தூய்மையான சமூகத்திற்கான ஒரு படியாகும்.",
    joinEco: "EcoTrack-இல் இணையுங்கள்", overview: "கண்ணோட்டம்",
    allReports: "அனைத்து புகார்கள்", myReports: "எனது புகார்கள்",
    newReport: "புதிய புகார்", analytics: "புள்ளிவிவரங்கள்",
    notifications: "அறிவிப்புகள்", profile: "சுயவிவரம்",
    signedIn: "உள்நுழைந்தவர்", adminWorkspace: "EcoTrack நிர்வாகம்",
    userWorkspace: "உங்கள் நிலையான சமூகப் பணித்தளம்",
    welcomeUser: "வரவேற்கிறோம்", manageReports: "புகார்களை நிர்வகி",
    createReport: "புகார் உருவாக்கு", refresh: "தரவைப் புதுப்பி",
    refreshShort: "புதுப்பி", totalReports: "மொத்த புகார்கள்",
    pending: "நிலுவையில்", inProgress: "செயல்பாட்டில்", collected: "சேகரிக்கப்பட்டது",
    submitted: "சமர்ப்பிக்கப்பட்ட புகார்கள்", awaiting: "நடவடிக்கைக்காக காத்திருக்கிறது",
    handling: "தற்போது கையாளப்படுகிறது", completed: "முடிக்கப்பட்ட புகார்கள்",
    environmentalProgress: "சுற்றுச்சூழல் முன்னேற்றம்",
    completionRate: "பதிவான புகார்களின் அடிப்படையிலான சேகரிப்பு நிறைவு விகிதம்.",
    collectedLabel: "சேகரிக்கப்பட்டது",
    actualData: "இந்த டாஷ்போர்டு உண்மையான புகார் நிலைகளை மட்டுமே பயன்படுத்துகிறது. சரிபார்க்கப்படாத கழிவு எடை அல்லது கார்பன் சேமிப்பை கணக்கிடாது.",
    recentReports: "சமீபத்திய புகார்கள்", viewAll: "அனைத்தையும் பார்",
    noReports: "இன்னும் புகார்கள் இல்லை.", wasteReports: "கழிவு புகார்கள்",
    search: "புகார்களைத் தேடு...", all: "அனைத்தும்", photo: "புகைப்படம்",
    user: "பயனர்", locationDescription: "இடம் / விளக்கம்", status: "நிலை",
    tracking: "கண்காணிப்பு", map: "வரைபடம்", actions: "செயல்கள்",
    noPhoto: "புகைப்படம் இல்லை", openMap: "வரைபடத்தைத் திற", noGPS: "GPS இல்லை",
    edit: "திருத்து", delete: "நீக்கு", noResults: "புகார்கள் எதுவும் கிடைக்கவில்லை.",
    editReport: "கழிவு புகாரைத் திருத்து", reportTitle: "கழிவைப் புகாரளி",
    reportHelp: "உங்கள் சமூகத்தைத் தூய்மையாக வைத்திருக்க உதவுங்கள். கீழே இடம் மற்றும் விவரங்களைச் சேர்க்கவும்.",
    wasteLocation: "கழிவு இருக்கும் இடம்",
    locationPlaceholder: "தெரு, பகுதி அல்லது அடையாள இடத்தை உள்ளிடவும்",
    description: "விளக்கம்", descriptionPlaceholder: "கழிவு மற்றும் சுற்றுப்புறத்தை விவரிக்கவும்...",
    wastePhoto: "கழிவு புகைப்படம் (JPG, PNG அல்லது WEBP · அதிகபட்சம் 5 MB)",
    removePhoto: "புகைப்படத்தை நீக்கு", gps: "GPS ஆயத்தொலைவுகள் (விருப்பம்)",
    useLocation: "எனது தற்போதைய இடத்தைப் பயன்படுத்து",
    locationCaptured: "இடம் பதிவு செய்யப்பட்டது", allowLocation: "GPS விவரங்களைச் சேர்க்க உலாவியில் இட அனுமதி வழங்கவும்.",
    latitude: "அட்சரேகை", longitude: "தீர்க்கரேகை", pleaseWait: "காத்திருக்கவும்...",
    saveChanges: "மாற்றங்களைச் சேமி", submitReport: "புகாரைச் சமர்ப்பி",
    cancelEdit: "திருத்தத்தை ரத்து செய்", unread: "படிக்காதவை",
    noNotifications: "அறிவிப்புகள் இல்லை.", statusUpdated: "புகார் நிலை புதுப்பிக்கப்பட்டது",
    markRead: "படித்ததாகக் குறி", caughtUp: "அனைத்து அறிவிப்புகளையும் பார்த்துவிட்டீர்கள்!",
    impact: "சுற்றுச்சூழல் தாக்க டாஷ்போர்டு",
    liveStats: "EcoTrack-இல் சேமிக்கப்பட்ட கழிவு புகார்களிலிருந்து கணக்கிடப்பட்ட நேரடி புள்ளிவிவரங்கள்.",
    allReportsLabel: "அனைத்து புகார்கள்", completion: "நிறைவு",
    breakdown: "புகார் நிலை விவரம்",
    verifiedData: "EcoTrack செயல்பாட்டு முன்னேற்றத்தை மட்டுமே காட்டுகிறது. சரிபார்க்கப்பட்ட அளவீடுகள் இல்லாததால் கார்பன் சேமிப்பு மற்றும் கழிவு எடை காட்டப்படவில்லை.",
    myProfile: "எனது சுயவிவரம்", name: "பெயர்", role: "கணக்கு வகை",
    footer: "ஸ்மார்ட் கழிவு மேலாண்மை · பசுமையான நாளையைக் கட்டமைப்போம்",
    homeTitle: "ஒவ்வொரு செயலிலும் தூய்மையான எதிர்காலம் தொடங்குகிறது.",
    required: "இடம் மற்றும் விளக்கத்தை உள்ளிடவும்",
    authError: "சர்வரிலிருந்து அங்கீகார token கிடைக்கவில்லை",
    welcomeToast: "EcoTrack-க்கு வரவேற்கிறோம்!", logoutToast: "வெற்றிகரமாக வெளியேறிவிட்டீர்கள்",
    reportUpdated: "புகார் வெற்றிகரமாக புதுப்பிக்கப்பட்டது",
    reportSubmitted: "கழிவு புகார் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது",
    reportDeleted: "புகார் நீக்கப்பட்டது", statusChanged: "புகார் நிலை புதுப்பிக்கப்பட்டது",
    confirmDelete: "இந்தப் புகாரை நிச்சயமாக நீக்க விரும்புகிறீர்களா?",
    badImage: "JPG, PNG அல்லது WEBP படத்தைத் தேர்ந்தெடுக்கவும்",
    imageLarge: "படத்தின் அளவு 5 MB-க்கு குறைவாக இருக்க வேண்டும்",
    geoUnsupported: "இந்த உலாவியில் இடம் கண்டறிதல் ஆதரிக்கப்படவில்லை",
    requestingLocation: "இட அனுமதி கோரப்படுகிறது...",
    locationSuccess: "இடம் வெற்றிகரமாக பதிவு செய்யப்பட்டது",
    locationDenied: "இட அனுமதி மறுக்கப்பட்டது",
    locationFailed: "உங்கள் இடத்தைக் கண்டறிய முடியவில்லை",
    loadingData: "EcoTrack தரவு ஏற்றப்படுகிறது...",
    dateUnavailable: "தேதி கிடைக்கவில்லை",
    onlyJpg: "JPG, PNG மற்றும் WEBP படங்கள் மட்டுமே அனுமதிக்கப்படும்",
    language: "மொழி"
  },

  Hindi: {
    home: "होम", login: "लॉगिन", register: "रजिस्टर", logout: "लॉगआउट",
    dashboard: "डैशबोर्ड", getStarted: "शुरू करें", signIn: "साइन इन",
    welcome: "वापसी पर स्वागत है", createAccount: "अपना खाता बनाएं",
    signInText: "अपनी हरित यात्रा जारी रखने के लिए साइन इन करें।",
    registerText: "अपने समुदाय से जुड़ें और बदलाव लाएं।",
    fullName: "पूरा नाम", email: "ईमेल पता", password: "पासवर्ड",
    enterName: "अपना नाम दर्ज करें", enterEmail: "you@example.com",
    enterPassword: "अपना पासवर्ड दर्ज करें", create: "खाता बनाएं",
    noAccount: "खाता नहीं है?", haveAccount: "पहले से खाता है?",
    smartWaste: "स्मार्ट कचरा प्रबंधन", hero1: "स्वच्छ दुनिया",
    hero2: "शुरू होती है", hero3: "आपसे।",
    heroText: "कचरे की रिपोर्ट करें, संग्रह की प्रगति देखें और अपने समुदाय को स्वच्छ और हरा-भरा बनाने में मदद करें।",
    growFuture: "बेहतर भविष्य बनाएं", smallActions: "छोटे कदम। हरित समुदाय।",
    techCommunity: "तकनीक और सामुदायिक भागीदारी साथ मिलकर काम करते हैं।",
    reportWaste: "कचरे की रिपोर्ट करें",
    reportWasteText: "फोटो और स्थान विवरण के साथ कचरे की रिपोर्ट भेजें।",
    locationTracking: "स्थान ट्रैकिंग", locationText: "अपनी GPS जानकारी रिपोर्ट के साथ जोड़ें।",
    trackProgress: "प्रगति ट्रैक करें",
    progressText: "रिपोर्ट से लेकर संग्रह तक स्थिति देखें।",
    joinChange: "बदलाव का हिस्सा बनें।",
    joinText: "हर जिम्मेदार रिपोर्ट स्वच्छ समुदाय की ओर एक कदम है।",
    joinEco: "EcoTrack से जुड़ें", overview: "अवलोकन",
    allReports: "सभी रिपोर्ट", myReports: "मेरी रिपोर्ट",
    newReport: "नई रिपोर्ट", analytics: "विश्लेषण",
    notifications: "सूचनाएं", profile: "प्रोफाइल",
    signedIn: "लॉगिन किया है", adminWorkspace: "EcoTrack प्रशासन",
    userWorkspace: "आपका टिकाऊ सामुदायिक कार्यक्षेत्र",
    welcomeUser: "स्वागत है", manageReports: "रिपोर्ट प्रबंधित करें",
    createReport: "रिपोर्ट बनाएं", refresh: "डेटा रीफ्रेश करें",
    refreshShort: "रीफ्रेश", totalReports: "कुल रिपोर्ट",
    pending: "लंबित", inProgress: "प्रगति में", collected: "एकत्र किया गया",
    submitted: "जमा की गई रिपोर्ट", awaiting: "कार्रवाई की प्रतीक्षा",
    handling: "वर्तमान में प्रक्रिया में", completed: "पूरी हुई रिपोर्ट",
    environmentalProgress: "पर्यावरणीय प्रगति",
    completionRate: "दर्ज रिपोर्ट के आधार पर संग्रह पूर्णता दर।",
    collectedLabel: "एकत्र किया गया",
    actualData: "यह डैशबोर्ड वास्तविक रिपोर्ट स्थितियों का उपयोग करता है। यह अप्रमाणित कचरे के वजन या कार्बन बचत का अनुमान नहीं लगाता।",
    recentReports: "हाल की रिपोर्ट", viewAll: "सभी देखें",
    noReports: "अभी कोई रिपोर्ट नहीं है।", wasteReports: "कचरा रिपोर्ट",
    search: "रिपोर्ट खोजें...", all: "सभी", photo: "फोटो",
    user: "उपयोगकर्ता", locationDescription: "स्थान / विवरण", status: "स्थिति",
    tracking: "ट्रैकिंग", map: "मानचित्र", actions: "कार्रवाई",
    noPhoto: "फोटो नहीं", openMap: "मानचित्र खोलें", noGPS: "GPS नहीं",
    edit: "संपादित करें", delete: "हटाएं", noResults: "कोई रिपोर्ट नहीं मिली।",
    editReport: "कचरा रिपोर्ट संपादित करें", reportTitle: "कचरे की रिपोर्ट करें",
    reportHelp: "अपने समुदाय को स्वच्छ रखने में मदद करें। नीचे स्थान और विवरण जोड़ें।",
    wasteLocation: "कचरे का स्थान", locationPlaceholder: "सड़क, क्षेत्र या पहचान स्थल दर्ज करें",
    description: "विवरण", descriptionPlaceholder: "कचरे और आसपास के क्षेत्र का वर्णन करें...",
    wastePhoto: "कचरे की फोटो (JPG, PNG या WEBP · अधिकतम 5 MB)",
    removePhoto: "फोटो हटाएं", gps: "GPS निर्देशांक (वैकल्पिक)",
    useLocation: "मेरा वर्तमान स्थान उपयोग करें", locationCaptured: "स्थान दर्ज किया गया",
    allowLocation: "GPS जोड़ने के लिए ब्राउज़र में स्थान अनुमति दें।",
    latitude: "अक्षांश", longitude: "देशांतर", pleaseWait: "कृपया प्रतीक्षा करें...",
    saveChanges: "बदलाव सहेजें", submitReport: "रिपोर्ट जमा करें",
    cancelEdit: "संपादन रद्द करें", unread: "अपठित",
    noNotifications: "कोई सूचना उपलब्ध नहीं है।", statusUpdated: "रिपोर्ट की स्थिति अपडेट हुई",
    markRead: "पढ़ा हुआ चिह्नित करें", caughtUp: "आपने सभी सूचनाएं देख ली हैं!",
    impact: "पर्यावरणीय प्रभाव डैशबोर्ड",
    liveStats: "EcoTrack में संग्रहीत कचरा रिपोर्ट से गणना किए गए आंकड़े।",
    allReportsLabel: "सभी रिपोर्ट", completion: "पूर्णता",
    breakdown: "रिपोर्ट स्थिति विवरण",
    verifiedData: "EcoTrack केवल संचालन की प्रगति दिखाता है। सत्यापित माप उपलब्ध न होने के कारण कार्बन बचत और कचरे का वजन नहीं दिखाया जाता।",
    myProfile: "मेरी प्रोफाइल", name: "नाम", role: "खाता भूमिका",
    footer: "स्मार्ट कचरा प्रबंधन · हरित भविष्य का निर्माण",
    homeTitle: "हर कदम से स्वच्छ भविष्य शुरू होता है।",
    required: "कृपया स्थान और विवरण दर्ज करें",
    authError: "सर्वर से प्रमाणीकरण टोकन नहीं मिला",
    welcomeToast: "EcoTrack में आपका स्वागत है!", logoutToast: "सफलतापूर्वक लॉगआउट हुआ",
    reportUpdated: "रिपोर्ट सफलतापूर्वक अपडेट हुई",
    reportSubmitted: "कचरा रिपोर्ट सफलतापूर्वक जमा हुई",
    reportDeleted: "रिपोर्ट हटा दी गई", statusChanged: "रिपोर्ट की स्थिति अपडेट हुई",
    confirmDelete: "क्या आप वाकई यह रिपोर्ट हटाना चाहते हैं?",
    badImage: "JPG, PNG या WEBP छवि चुनें",
    imageLarge: "छवि 5 MB से छोटी होनी चाहिए",
    geoUnsupported: "इस ब्राउज़र में स्थान सुविधा उपलब्ध नहीं है",
    requestingLocation: "स्थान अनुमति मांगी जा रही है...",
    locationSuccess: "स्थान सफलतापूर्वक दर्ज हुआ",
    locationDenied: "स्थान अनुमति अस्वीकार की गई",
    locationFailed: "आपका स्थान प्राप्त नहीं हो सका",
    loadingData: "EcoTrack डेटा लोड हो रहा है...",
    dateUnavailable: "तारीख उपलब्ध नहीं", onlyJpg: "केवल JPG, PNG और WEBP छवियां स्वीकार हैं",
    language: "भाषा"
  },

  Malayalam: {
    home: "ഹോം", login: "ലോഗിൻ", register: "രജിസ്റ്റർ", logout: "ലോഗ്ഔട്ട്",
    dashboard: "ഡാഷ്ബോർഡ്", getStarted: "ആരംഭിക്കുക", signIn: "സൈൻ ഇൻ",
    welcome: "തിരികെ സ്വാഗതം", createAccount: "അക്കൗണ്ട് സൃഷ്ടിക്കുക",
    signInText: "നിങ്ങളുടെ ഹരിത യാത്ര തുടരാൻ സൈൻ ഇൻ ചെയ്യുക.",
    registerText: "നിങ്ങളുടെ സമൂഹത്തിൽ ചേർന്ന് മാറ്റം സൃഷ്ടിക്കുക.",
    fullName: "പൂർണ്ണ പേര്", email: "ഇമെയിൽ വിലാസം", password: "പാസ്‌വേഡ്",
    enterName: "നിങ്ങളുടെ പേര് നൽകുക", enterEmail: "you@example.com",
    enterPassword: "പാസ്‌വേഡ് നൽകുക", create: "അക്കൗണ്ട് സൃഷ്ടിക്കുക",
    noAccount: "അക്കൗണ്ട് ഇല്ലേ?", haveAccount: "നേരത്തെ അക്കൗണ്ട് ഉണ്ടോ?",
    smartWaste: "സ്മാർട്ട് മാലിന്യ നിയന്ത്രണം", hero1: "ശുചിത്വമുള്ള ലോകം",
    hero2: "ആരംഭിക്കുന്നത്", hero3: "നിങ്ങളിൽ നിന്ന്.",
    heroText: "മാലിന്യം റിപ്പോർട്ട് ചെയ്യുക, ശേഖരണ പുരോഗതി നിരീക്ഷിക്കുക, നിങ്ങളുടെ സമൂഹത്തെ വൃത്തിയുള്ളതും ഹരിതാഭവുമാക്കുക.",
    growFuture: "മികച്ച ഭാവി വളർത്താം", smallActions: "ചെറിയ പ്രവർത്തനങ്ങൾ. ഹരിത സമൂഹങ്ങൾ.",
    techCommunity: "സാങ്കേതികവിദ്യയും സമൂഹ പങ്കാളിത്തവും ഒരുമിച്ച് പ്രവർത്തിക്കുന്നു.",
    reportWaste: "മാലിന്യം റിപ്പോർട്ട് ചെയ്യുക",
    reportWasteText: "ഫോട്ടോയും സ്ഥലവിവരങ്ങളും ചേർത്ത് മാലിന്യം റിപ്പോർട്ട് ചെയ്യുക.",
    locationTracking: "സ്ഥല നിരീക്ഷണം", locationText: "നിങ്ങളുടെ GPS വിവരങ്ങൾ റിപ്പോർട്ടിനൊപ്പം ചേർക്കുക.",
    trackProgress: "പുരോഗതി നിരീക്ഷിക്കുക",
    progressText: "റിപ്പോർട്ട് മുതൽ ശേഖരണം വരെ നില പിന്തുടരുക.",
    joinChange: "മാറ്റത്തിന്റെ ഭാഗമാകൂ.",
    joinText: "ഓരോ ഉത്തരവാദിത്തമുള്ള റിപ്പോർട്ടും ശുചിത്വമുള്ള സമൂഹത്തിലേക്കുള്ള ചുവടാണ്.",
    joinEco: "EcoTrack-ൽ ചേരുക", overview: "അവലോകനം",
    allReports: "എല്ലാ റിപ്പോർട്ടുകളും", myReports: "എന്റെ റിപ്പോർട്ടുകൾ",
    newReport: "പുതിയ റിപ്പോർട്ട്", analytics: "വിശകലനം",
    notifications: "അറിയിപ്പുകൾ", profile: "പ്രൊഫൈൽ",
    signedIn: "ലോഗിൻ ചെയ്തത്", adminWorkspace: "EcoTrack അഡ്മിനിസ്ട്രേഷൻ",
    userWorkspace: "നിങ്ങളുടെ സുസ്ഥിര സമൂഹ പ്രവർത്തനമേഖല",
    welcomeUser: "സ്വാഗതം", manageReports: "റിപ്പോർട്ടുകൾ നിയന്ത്രിക്കുക",
    createReport: "റിപ്പോർട്ട് സൃഷ്ടിക്കുക", refresh: "ഡാറ്റ പുതുക്കുക",
    refreshShort: "പുതുക്കുക", totalReports: "ആകെ റിപ്പോർട്ടുകൾ",
    pending: "തീർപ്പുകൽപ്പിക്കാത്തത്", inProgress: "പുരോഗതിയിൽ", collected: "ശേഖരിച്ചു",
    submitted: "സമർപ്പിച്ച റിപ്പോർട്ടുകൾ", awaiting: "നടപടിക്കായി കാത്തിരിക്കുന്നു",
    handling: "നിലവിൽ കൈകാര്യം ചെയ്യുന്നു", completed: "പൂർത്തിയായ റിപ്പോർട്ടുകൾ",
    environmentalProgress: "പരിസ്ഥിതി പുരോഗതി",
    completionRate: "രേഖപ്പെടുത്തിയ റിപ്പോർട്ടുകളുടെ അടിസ്ഥാനത്തിലുള്ള ശേഖരണ നിരക്ക്.",
    collectedLabel: "ശേഖരിച്ചു",
    actualData: "ഈ ഡാഷ്ബോർഡ് യഥാർത്ഥ റിപ്പോർട്ട് നിലകളാണ് ഉപയോഗിക്കുന്നത്. സ്ഥിരീകരിക്കാത്ത മാലിന്യഭാരമോ കാർബൺ ലാഭമോ കണക്കാക്കുന്നില്ല.",
    recentReports: "സമീപകാല റിപ്പോർട്ടുകൾ", viewAll: "എല്ലാം കാണുക",
    noReports: "ഇതുവരെ റിപ്പോർട്ടുകളില്ല.", wasteReports: "മാലിന്യ റിപ്പോർട്ടുകൾ",
    search: "റിപ്പോർട്ടുകൾ തിരയുക...", all: "എല്ലാം", photo: "ഫോട്ടോ",
    user: "ഉപയോക്താവ്", locationDescription: "സ്ഥലം / വിവരണം", status: "നില",
    tracking: "ട്രാക്കിംഗ്", map: "മാപ്പ്", actions: "നടപടികൾ",
    noPhoto: "ഫോട്ടോ ഇല്ല", openMap: "മാപ്പ് തുറക്കുക", noGPS: "GPS ഇല്ല",
    edit: "തിരുത്തുക", delete: "നീക്കം ചെയ്യുക", noResults: "റിപ്പോർട്ടുകളൊന്നും കണ്ടെത്തിയില്ല.",
    editReport: "മാലിന്യ റിപ്പോർട്ട് തിരുത്തുക", reportTitle: "മാലിന്യം റിപ്പോർട്ട് ചെയ്യുക",
    reportHelp: "നിങ്ങളുടെ സമൂഹം വൃത്തിയായി സൂക്ഷിക്കാൻ സഹായിക്കുക. സ്ഥലവും വിവരങ്ങളും ചേർക്കുക.",
    wasteLocation: "മാലിന്യമുള്ള സ്ഥലം", locationPlaceholder: "തെരുവ്, പ്രദേശം അല്ലെങ്കിൽ അടയാളസ്ഥലം നൽകുക",
    description: "വിവരണം", descriptionPlaceholder: "മാലിന്യവും ചുറ്റുപാടും വിവരിക്കുക...",
    wastePhoto: "മാലിന്യ ഫോട്ടോ (JPG, PNG അല്ലെങ്കിൽ WEBP · പരമാവധി 5 MB)",
    removePhoto: "ഫോട്ടോ നീക്കം ചെയ്യുക", gps: "GPS കോർഡിനേറ്റുകൾ (ഓപ്ഷണൽ)",
    useLocation: "എന്റെ നിലവിലെ സ്ഥലം ഉപയോഗിക്കുക", locationCaptured: "സ്ഥലം രേഖപ്പെടുത്തി",
    allowLocation: "GPS ചേർക്കാൻ ബ്രൗസറിൽ ലൊക്കേഷൻ അനുമതി നൽകുക.",
    latitude: "അക്ഷാംശം", longitude: "രേഖാംശം", pleaseWait: "ദയവായി കാത്തിരിക്കുക...",
    saveChanges: "മാറ്റങ്ങൾ സംരക്ഷിക്കുക", submitReport: "റിപ്പോർട്ട് സമർപ്പിക്കുക",
    cancelEdit: "തിരുത്തൽ റദ്ദാക്കുക", unread: "വായിക്കാത്തത്",
    noNotifications: "അറിയിപ്പുകളൊന്നുമില്ല.", statusUpdated: "റിപ്പോർട്ട് നില പുതുക്കി",
    markRead: "വായിച്ചതായി അടയാളപ്പെടുത്തുക", caughtUp: "എല്ലാ അറിയിപ്പുകളും കണ്ടുകഴിഞ്ഞു!",
    impact: "പരിസ്ഥിതി സ്വാധീന ഡാഷ്ബോർഡ്",
    liveStats: "EcoTrack-ൽ സൂക്ഷിച്ചിരിക്കുന്ന റിപ്പോർട്ടുകളിൽ നിന്ന് കണക്കാക്കിയ വിവരങ്ങൾ.",
    allReportsLabel: "എല്ലാ റിപ്പോർട്ടുകളും", completion: "പൂർത്തീകരണം",
    breakdown: "റിപ്പോർട്ട് നില വിശദാംശങ്ങൾ",
    verifiedData: "EcoTrack പ്രവർത്തന പുരോഗതി മാത്രമാണ് കാണിക്കുന്നത്. സ്ഥിരീകരിച്ച അളവുകൾ ലഭ്യമല്ലാത്തതിനാൽ കാർബൺ ലാഭവും മാലിന്യ ഭാരവും കാണിക്കുന്നില്ല.",
    myProfile: "എന്റെ പ്രൊഫൈൽ", name: "പേര്", role: "അക്കൗണ്ട് വിഭാഗം",
    footer: "സ്മാർട്ട് മാലിന്യ നിയന്ത്രണം · ഹരിത നാളെയെ സൃഷ്ടിക്കുന്നു",
    homeTitle: "ഓരോ പ്രവർത്തനത്തിലൂടെയും ശുചിത്വമുള്ള ഭാവി ആരംഭിക്കുന്നു.",
    required: "സ്ഥലവും വിവരണവും നൽകുക",
    authError: "സെർവറിൽ നിന്ന് അംഗീകാര ടോക്കൺ ലഭിച്ചില്ല",
    welcomeToast: "EcoTrack-ലേക്ക് സ്വാഗതം!", logoutToast: "വിജയകരമായി ലോഗ്ഔട്ട് ചെയ്തു",
    reportUpdated: "റിപ്പോർട്ട് വിജയകരമായി പുതുക്കി",
    reportSubmitted: "മാലിന്യ റിപ്പോർട്ട് വിജയകരമായി സമർപ്പിച്ചു",
    reportDeleted: "റിപ്പോർട്ട് നീക്കം ചെയ്തു", statusChanged: "റിപ്പോർട്ട് നില പുതുക്കി",
    confirmDelete: "ഈ റിപ്പോർട്ട് നീക്കം ചെയ്യണമെന്ന് ഉറപ്പാണോ?",
    badImage: "JPG, PNG അല്ലെങ്കിൽ WEBP ചിത്രം തിരഞ്ഞെടുക്കുക",
    imageLarge: "ചിത്രം 5 MB-ൽ കുറവായിരിക്കണം",
    geoUnsupported: "ഈ ബ്രൗസറിൽ ലൊക്കേഷൻ സൗകര്യം ലഭ്യമല്ല",
    requestingLocation: "ലൊക്കേഷൻ അനുമതി അഭ്യർത്ഥിക്കുന്നു...",
    locationSuccess: "സ്ഥലം വിജയകരമായി രേഖപ്പെടുത്തി",
    locationDenied: "ലൊക്കേഷൻ അനുമതി നിരസിച്ചു",
    locationFailed: "നിങ്ങളുടെ സ്ഥലം ലഭ്യമാക്കാനായില്ല",
    loadingData: "EcoTrack ഡാറ്റ ലോഡ് ചെയ്യുന്നു...",
    dateUnavailable: "തീയതി ലഭ്യമല്ല",
    onlyJpg: "JPG, PNG, WEBP ചിത്രങ്ങൾ മാത്രമേ അനുവദിക്കൂ",
    language: "ഭാഷ"
  }
};

const initialForm = { location: "", description: "" };

function App() {
  const [token, setToken] = useState(localStorage.getItem("ecoToken") || "");
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ecoUser") || "null");
    } catch {
      return null;
    }
  });

  const [page, setPage] = useState("home");
  const [section, setSection] = useState("overview");
  const [dark, setDark] = useState(localStorage.getItem("ecoTheme") === "dark");
  const [language, setLanguage] = useState(localStorage.getItem("ecoLanguage") || "English");
  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "" });
  const [reportForm, setReportForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [coordinates, setCoordinates] = useState({ latitude: "", longitude: "" });
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const t = (key) => translations[language]?.[key] || translations.English[key] || key;
  const isAdmin = user?.role === "admin";

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };

  const request = async (path, options = {}) => {
    const isFormData = options.body instanceof FormData;
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        ...(!isFormData ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
      }
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || "Something went wrong");
    return data;
  };

  const photoUrl = (path) =>
    !path ? "" : path.startsWith("http") ? path : `${SERVER}${path}`;

  const formatDate = (date) =>
    date ? new Date(date).toLocaleString() : t("dateUnavailable");

  const getOwnerName = (report) =>
    report.userId?.name || report.user?.name || report.name || t("user");

  const getCoordinates = (report) => {
    const lat = report.coordinates?.latitude;
    const lng = report.coordinates?.longitude;

    return typeof lat === "number" &&
      typeof lng === "number" &&
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= -90 && lat <= 90 &&
      lng >= -180 && lng <= 180
      ? { latitude: lat, longitude: lng }
      : null;
  };

  const mapUrl = (report) => {
    const coords = getCoordinates(report);

    return coords
      ? `https://www.openstreetmap.org/?mlat=${coords.latitude}&mlon=${coords.longitude}#map=16/${coords.latitude}/${coords.longitude}`
      : "";
  };

  const loadDashboard = async () => {
    if (!token || !user) return;

    setLoading(true);

    try {
      if (isAdmin) {
        const [reportData, statsData] = await Promise.all([
          request("/admin/reports"),
          request("/admin/stats")
        ]);

        setReports(reportData.reports || []);
        setStats(statsData.stats || statsData);
      } else {
        const reportData = await request("/reports/my-reports");
        setReports(reportData.reports || []);
      }
    } catch (error) {
      notify(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && user) {
      setPage("dashboard");
      loadDashboard();
    }
  }, [token, user]);

  useEffect(() => {
    localStorage.setItem("ecoTheme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    localStorage.setItem("ecoLanguage", language);
  }, [language]);

  const unreadReports = reports.filter(
    (report) => report.isNotificationRead === false
  );

  const totals = useMemo(() => {
    const total = reports.length;
    const collected = reports.filter((r) => r.status === "Collected").length;
    const progress = reports.filter((r) => r.status === "In Progress").length;
    const pending = reports.filter((r) => r.status === "Reported").length;

    return {
      total,
      collected,
      progress,
      pending,
      rate: total ? Math.round((collected / total) * 100) : 0
    };
  }, [reports]);

  const filteredReports = useMemo(() => reports.filter((report) => {
    const text =
      `${report.location} ${report.description} ${getOwnerName(report)}`.toLowerCase();

    return text.includes(search.toLowerCase()) &&
      (filter === "All" || report.status === filter);
  }), [reports, search, filter]);

  const handleAuth = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const endpoint =
        authMode === "login" ? "/auth/login" : "/auth/register";

      const data = await request(endpoint, {
        method: "POST",
        body: JSON.stringify(authForm)
      });

      const newToken = data.token || data.accessToken;
      const newUser = data.user || data;

      if (!newToken) throw new Error(t("authError"));

      setToken(newToken);
      setUser(newUser);

      localStorage.setItem("ecoToken", newToken);
      localStorage.setItem("ecoUser", JSON.stringify(newUser));

      setPage("dashboard");
      setSection("overview");
      notify(t("welcomeToast"));
    } catch (error) {
      notify(error.message);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("ecoToken");
    localStorage.removeItem("ecoUser");

    setToken("");
    setUser(null);
    setReports([]);
    setPage("home");
    setSection("overview");
    resetReportForm();

    notify(t("logoutToast"));
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      return notify(t("geoUnsupported"));
    }

    notify(t("requestingLocation"));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({
          latitude: String(position.coords.latitude),
          longitude: String(position.coords.longitude)
        });

        notify(t("locationSuccess"));
      },
      (error) => {
        notify(
          error.code === 1
            ? t("locationDenied")
            : t("locationFailed")
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  };

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      notify(t("badImage"));
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      notify(t("imageLarge"));
      event.target.value = "";
      return;
    }

    if (photoPreview.startsWith("blob:")) {
      URL.revokeObjectURL(photoPreview);
    }

    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const resetReportForm = () => {
    if (photoPreview.startsWith("blob:")) {
      URL.revokeObjectURL(photoPreview);
    }

    setReportForm(initialForm);
    setEditingId(null);
    setPhoto(null);
    setPhotoPreview("");
    setCoordinates({ latitude: "", longitude: "" });
  };

  const submitReport = async (event) => {
    event.preventDefault();

    if (!reportForm.location.trim() || !reportForm.description.trim()) {
      return notify(t("required"));
    }

    const body = new FormData();

    body.append("location", reportForm.location.trim());
    body.append("description", reportForm.description.trim());

    if (photo) body.append("photo", photo);

    if (coordinates.latitude !== "" && coordinates.longitude !== "") {
      body.append("latitude", coordinates.latitude);
      body.append("longitude", coordinates.longitude);
    }

    setLoading(true);

    try {
      if (editingId) {
        await request(`/reports/${editingId}`, {
          method: "PUT",
          body
        });

        notify(t("reportUpdated"));
      } else {
        await request("/reports", {
          method: "POST",
          body
        });

        notify(t("reportSubmitted"));
      }

      resetReportForm();
      await loadDashboard();
      setSection("reports");
    } catch (error) {
      notify(error.message);
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (report) => {
    setEditingId(report._id);

    setReportForm({
      location: report.location || "",
      description: report.description || ""
    });

    const coords = getCoordinates(report);

    setCoordinates({
      latitude: coords ? String(coords.latitude) : "",
      longitude: coords ? String(coords.longitude) : ""
    });

    setPhoto(null);
    setPhotoPreview(report.photo ? photoUrl(report.photo) : "");
    setSection("report");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteReport = async (id) => {
    if (!window.confirm(t("confirmDelete"))) return;

    try {
      await request(
        isAdmin ? `/admin/reports/${id}` : `/reports/${id}`,
        { method: "DELETE" }
      );

      notify(t("reportDeleted"));
      await loadDashboard();
    } catch (error) {
      notify(error.message);
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await request(`/admin/reports/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status })
      });

      notify(t("statusChanged"));
      await loadDashboard();
    } catch (error) {
      notify(error.message);
    }
  };

  const markRead = async (report) => {
    try {
      await request(`/reports/${report._id}/notification/read`, {
        method: "PUT"
      });

      setReports((previous) =>
        previous.map((item) =>
          item._id === report._id
            ? { ...item, isNotificationRead: true }
            : item
        )
      );
    } catch (error) {
      notify(error.message);
    }
  };

  const statusLabel = (status) => ({
    Reported: t("pending"),
    "In Progress": t("inProgress"),
    Collected: t("collected")
  }[status] || status);

  const renderTimeline = (report) => {
    const history = Array.isArray(report.statusHistory)
      ? [...report.statusHistory]
      : [];

    if (!history.length) {
      history.push({
        status: "Reported",
        updatedAt: report.createdAt
      });

      if (report.status && report.status !== "Reported") {
        history.push({
          status: report.status,
          updatedAt: report.updatedAt
        });
      }
    }

    const order = ["Reported", "In Progress", "Collected"];
    const completed = new Set(history.map((item) => item.status));

    return (
      <div>
        <div className="timeline">
          {order.map((status) => (
            <div
              key={status}
              className={`timeline-step ${completed.has(status) ? "done" : ""}`}
            >
              {completed.has(status) ? "● " : "○ "}
              {statusLabel(status)}
            </div>
          ))}
        </div>

        {history.map((item, index) => (
          <div
            key={`${item.status}-${index}`}
            className="muted history-date"
          >
            {statusLabel(item.status)} · {formatDate(item.updatedAt)}
          </div>
        ))}
      </div>
    );
  };

  const renderReportTable = () => (
    <div className="panel">
      <div className="between panel-heading">
        <h3>{t("wasteReports")}</h3>
        <button
          className="btn secondary small"
          onClick={loadDashboard}
        >
          ↻ {t("refreshShort")}
        </button>
      </div>

      <div className="row search-row">
        <input
          placeholder={t("search")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">{t("all")}</option>
          <option value="Reported">{t("pending")}</option>
          <option value="In Progress">{t("inProgress")}</option>
          <option value="Collected">{t("collected")}</option>
        </select>
      </div>

      {filteredReports.length === 0 ? (
        <div className="empty">{t("noResults")}</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t("photo")}</th>
                {isAdmin && <th>{t("user")}</th>}
                <th>{t("locationDescription")}</th>
                <th>{t("status")}</th>
                <th>{t("tracking")}</th>
                <th>{t("map")}</th>
                <th>{t("actions")}</th>
              </tr>
            </thead>

            <tbody>
              {filteredReports.map((report) => (
                <tr key={report._id}>
                  <td>
                    {report.photo ? (
                      <a
                        href={photoUrl(report.photo)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          className="photo"
                          src={photoUrl(report.photo)}
                          alt="Waste report"
                        />
                      </a>
                    ) : (
                      <span className="muted">{t("noPhoto")}</span>
                    )}
                  </td>

                  {isAdmin && <td>{getOwnerName(report)}</td>}

                  <td className="report-description">
                    <strong>{report.location}</strong>
                    <div className="muted">{report.description}</div>
                    <div className="muted tiny">
                      {formatDate(report.createdAt)}
                    </div>
                  </td>

                  <td>
                    <span className="pill">
                      {statusLabel(report.status)}
                    </span>
                  </td>

                  <td className="tracking-cell">
                    {renderTimeline(report)}
                  </td>

                  <td>
                    {mapUrl(report) ? (
                      <a
                        href={mapUrl(report)}
                        target="_blank"
                        rel="noreferrer"
                        className="map-link"
                      >
                        {t("openMap")} ↗
                      </a>
                    ) : (
                      <span className="muted">{t("noGPS")}</span>
                    )}
                  </td>

                  <td>
                    <div className="row action-row">
                      {isAdmin ? (
                        <>
                          <select
                            aria-label="Update report status"
                            value={report.status}
                            onChange={(e) =>
                              changeStatus(report._id, e.target.value)
                            }
                          >
                            <option value="Reported">{t("pending")}</option>
                            <option value="In Progress">{t("inProgress")}</option>
                            <option value="Collected">{t("collected")}</option>
                          </select>

                          <button
                            className="btn danger small"
                            onClick={() => deleteReport(report._id)}
                          >
                            {t("delete")}
                          </button>
                        </>
                      ) : report.status === "Reported" ? (
                        <>
                          <button
                            className="btn secondary small"
                            onClick={() => startEdit(report)}
                          >
                            {t("edit")}
                          </button>

                          <button
                            className="btn danger small"
                            onClick={() => deleteReport(report._id)}
                          >
                            {t("delete")}
                          </button>
                        </>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderOverview = () => (
    <>
      <div className="stats-grid">
        {[
          [t("totalReports"), totals.total, t("submitted"), "🌿"],
          [t("pending"), totals.pending, t("awaiting"), "⌛"],
          [t("inProgress"), totals.progress, t("handling"), "♻️"],
          [t("collected"), totals.collected, t("completed"), "✓"]
        ].map(([label, value, sub, icon]) => (
          <div className="stat" key={label}>
            <div className="stat-top">
              <span className="stat-icon">{icon}</span>
              <span>{label}</span>
            </div>
            <strong>{value}</strong>
            <span>{sub}</span>
          </div>
        ))}
      </div>

      <div className="content-grid">
        <div className="panel progress-panel">
          <span className="eyebrow">🌱 ECOTRACK</span>
          <h3>{t("environmentalProgress")}</h3>
          <p>{t("completionRate")}</p>

          <div className="between">
            <strong className="big-number">{totals.rate}%</strong>
            <span className="muted">{t("collectedLabel")}</span>
          </div>

          <div className="progress">
            <div style={{ width: `${totals.rate}%` }} />
          </div>

          <p className="small-note">{t("actualData")}</p>
        </div>

        <div className="panel">
          <div className="between panel-heading">
            <h3>{t("recentReports")}</h3>
            <button
              className="btn secondary small"
              onClick={() => setSection("reports")}
            >
              {t("viewAll")}
            </button>
          </div>

          {reports.slice(0, 4).length === 0 ? (
            <div className="empty">{t("noReports")}</div>
          ) : (
            reports.slice(0, 4).map((report) => (
              <div className="recent-item" key={report._id}>
                <div>
                  <strong>{report.location}</strong>
                  <div className="muted tiny">
                    {formatDate(report.createdAt)}
                  </div>
                </div>
                <span className="pill">
                  {statusLabel(report.status)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );

  const renderReportForm = () => (
    <div className="panel form-panel">
      <span className="eyebrow">🌿 COMMUNITY ACTION</span>

      <h3>{editingId ? t("editReport") : t("reportTitle")}</h3>
      <p>{t("reportHelp")}</p>

      <form onSubmit={submitReport}>
        <div className="field">
          <label>{t("wasteLocation")} *</label>
          <input
            placeholder={t("locationPlaceholder")}
            value={reportForm.location}
            onChange={(e) =>
              setReportForm({
                ...reportForm,
                location: e.target.value
              })
            }
            required
          />
        </div>

        <div className="field">
          <label>{t("description")} *</label>
          <textarea
            placeholder={t("descriptionPlaceholder")}
            value={reportForm.description}
            onChange={(e) =>
              setReportForm({
                ...reportForm,
                description: e.target.value
              })
            }
            required
          />
        </div>

        <div className="field">
          <label>{t("wastePhoto")}</label>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePhoto}
          />

          {photoPreview && (
            <div className="image-preview-wrap">
              <img
                src={photoPreview}
                alt="Selected waste"
                className="preview"
              />

              <button
                type="button"
                className="btn secondary small"
                onClick={() => {
                  if (photoPreview.startsWith("blob:")) {
                    URL.revokeObjectURL(photoPreview);
                  }
                  setPhoto(null);
                  setPhotoPreview("");
                }}
              >
                {t("removePhoto")}
              </button>
            </div>
          )}
        </div>

        <div className="field">
          <label>{t("gps")}</label>

          <button
            type="button"
            className="btn secondary location-button"
            onClick={getCurrentLocation}
          >
            📍 {t("useLocation")}
          </button>

          {coordinates.latitude !== "" &&
          coordinates.longitude !== "" ? (
            <div className="notice">
              <strong>✓ {t("locationCaptured")}</strong>
              <div className="muted tiny">
                {t("latitude")}: {coordinates.latitude} ·
                {t("longitude")}: {coordinates.longitude}
              </div>
            </div>
          ) : (
            <p className="small-note">{t("allowLocation")}</p>
          )}

          <LocationPicker
            coordinates={coordinates}
            onChange={(newCoordinates) => {
              setCoordinates({
                latitude: String(newCoordinates.latitude),
                longitude: String(newCoordinates.longitude)
              });
            }}
          />
        </div>

        <div className="row form-actions">
          <button className="btn" type="submit" disabled={loading}>
            {loading
              ? t("pleaseWait")
              : editingId
                ? t("saveChanges")
                : t("submitReport")}
          </button>

          {editingId && (
            <button
              className="btn secondary"
              type="button"
              onClick={resetReportForm}
            >
              {t("cancelEdit")}
            </button>
          )}
        </div>
      </form>
    </div>
  );

  const renderNotifications = () => (
    <div className="panel">
      <div className="between panel-heading">
        <h3>{t("notifications")}</h3>
        <span className="pill">
          {unreadReports.length} {t("unread")}
        </span>
      </div>

      {reports.length === 0 ? (
        <div className="empty">{t("noNotifications")}</div>
      ) : (
        reports
          .filter((r) => r.isNotificationRead === false)
          .map((report) => (
            <div className="notice unread" key={report._id}>
              <div className="between">
                <strong>{t("statusUpdated")}</strong>
                <span className="pill">
                  {statusLabel(report.status)}
                </span>
              </div>

              <p>
                Your report at <strong>{report.location}</strong> is now{" "}
                <strong>{statusLabel(report.status)}</strong>.
              </p>

              <button
                className="btn secondary small"
                onClick={() => markRead(report)}
              >
                {t("markRead")}
              </button>
            </div>
          ))
      )}

      {unreadReports.length === 0 && (
        <div className="empty">{t("caughtUp")} 🌱</div>
      )}
    </div>
  );

  const renderAnalytics = () => (
    <div className="panel">
      <span className="eyebrow">🌍 ECOTRACK INSIGHTS</span>
      <h3>{t("impact")}</h3>
      <p>{t("liveStats")}</p>

      <div className="stats-grid analytics-stats">
        {[
          [t("allReportsLabel"), totals.total],
          [t("collected"), totals.collected],
          [t("pending"), totals.pending],
          [t("completion"), `${totals.rate}%`]
        ].map(([label, value]) => (
          <div className="stat" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <h3 className="breakdown-title">{t("breakdown")}</h3>

      {[
        [t("pending"), totals.pending],
        [t("inProgress"), totals.progress],
        [t("collected"), totals.collected]
      ].map(([label, value]) => (
        <div className="bar-item" key={label}>
          <div className="between">
            <strong>{label}</strong>
            <span className="muted">{value}</span>
          </div>

          <div className="progress">
            <div
              style={{
                width: `${
                  totals.total ? (value / totals.total) * 100 : 0
                }%`
              }}
            />
          </div>
        </div>
      ))}

      <p className="small-note">{t("verifiedData")}</p>
    </div>
  );

  const renderProfile = () => (
    <div className="panel profile-panel">
      <span className="eyebrow">🌱 ECOTRACK ACCOUNT</span>
      <h3>{t("myProfile")}</h3>

      <div className="field">
        <label>{t("name")}</label>
        <input value={user?.name || ""} readOnly />
      </div>

      <div className="field">
        <label>{t("email")}</label>
        <input value={user?.email || ""} readOnly />
      </div>

      <div className="field">
        <label>{t("role")}</label>
        <input value={user?.role || "user"} readOnly />
      </div>

      <button className="btn danger" onClick={logout}>
        {t("logout")}
      </button>
    </div>
  );

  const renderDashboard = () => {
    const menu = isAdmin
      ? [
          ["overview", `▦ ${t("overview")}`],
          ["reports", `♧ ${t("allReports")}`],
          ["map", "🌍 Reports Map"],
          ["analytics", `↗ ${t("analytics")}`],
          ["profile", `♙ ${t("profile")}`]
        ]
      : [
          ["overview", `▦ ${t("overview")}`],
          ["report", `＋ ${t("newReport")}`],
          ["reports", `♧ ${t("myReports")}`],
          [
            "notifications",
            `♧ ${t("notifications")}${
              unreadReports.length ? ` (${unreadReports.length})` : ""
            }`
          ],
          ["profile", `♙ ${t("profile")}`]
        ];

    const heading = {
      overview: `${t("welcomeUser")}, ${user?.name || ""}`,
      report: t("createReport"),
      reports: isAdmin ? t("manageReports") : t("myReports"),
      map: "Community Reports Map",
      analytics: t("analytics"),
      notifications: t("notifications"),
      profile: t("profile")
    }[section];

    return (
      <div className="dashboard">
        <aside className="sidebar">
          <div className="sidebar-label">WORKSPACE</div>

          {menu.map(([key, label]) => (
            <button
              key={key}
              className={`side-link ${
                section === key ? "active" : ""
              }`}
              onClick={() => setSection(key)}
            >
              {label}
            </button>
          ))}

          <div className="sidebar-user">
            <div className="avatar">
              {(user?.name || "E").charAt(0).toUpperCase()}
            </div>

            <div>
              <span>{t("signedIn")}</span>
              <strong>{user?.name || "EcoTrack User"}</strong>
            </div>
          </div>
        </aside>

        <main className="dash-main">
          <div className="dash-head">
            <div>
              <span className="eyebrow">
                🌿 ECOTRACK / {isAdmin ? "ADMIN" : "COMMUNITY"}
              </span>

              <h2>{heading}</h2>

              <span className="muted">
                {isAdmin
                  ? t("adminWorkspace")
                  : t("userWorkspace")}
              </span>
            </div>

            <button
              className="btn secondary small"
              onClick={loadDashboard}
            >
              ↻ {t("refresh")}
            </button>
          </div>

          {loading && (
            <p className="muted">{t("loadingData")}</p>
          )}

          {section === "overview" && renderOverview()}

          {section === "report" && !isAdmin && renderReportForm()}

          {section === "reports" && renderReportTable()}

          {section === "map" && isAdmin && (
            <ReportsMap reports={reports} />
          )}

          {section === "analytics" && isAdmin && renderAnalytics()}

          {section === "notifications" && !isAdmin && renderNotifications()}

          {section === "profile" && renderProfile()}
        </main>
      </div>
    );
  };

  const openAuth = (mode) => {
    setAuthMode(mode);
    setPage("auth");
  };

  const renderHome = () => (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <span className="eyebrow hero-tag">
            🌿 {t("smartWaste")}
          </span>

          <h1>
            {t("hero1")}
            <br />
            {t("hero2")} <span>{t("hero3")}</span>
          </h1>

          <p>{t("heroText")}</p>

          <div className="row hero-actions">
            <button
              className="btn"
              onClick={() => openAuth("register")}
            >
              {t("getStarted")} →
            </button>

            <button
              className="btn secondary"
              onClick={() => openAuth("login")}
            >
              {t("signIn")}
            </button>
          </div>

          <div className="hero-footnote">
            <span>✳</span> Small steps make a lasting difference.
          </div>
        </div>

        <div className="hero-art">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="sun-disc" />
          <div className="hero-plant">🌱</div>
          <div className="floating-leaf leaf-one">🍃</div>
          <div className="floating-leaf leaf-two">🌿</div>

          <div className="art-caption">
            <strong>Grow Green</strong>
            <span>Live sustainably</span>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-title">
          <span className="eyebrow">{t("growFuture")}</span>
          <h2>{t("smallActions")}</h2>
          <p>{t("techCommunity")}</p>
        </div>

        <div className="feature-grid">
          {[
            ["📸", t("reportWaste"), t("reportWasteText")],
            ["📍", t("locationTracking"), t("locationText")],
            ["🌿", t("trackProgress"), t("progressText")]
          ].map(([icon, title, description]) => (
            <div className="feature" key={title}>
              <div className="feature-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="feature-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      <section className="join-section container">
        <div>
          <span className="eyebrow">🌍 ONE COMMUNITY</span>
          <h2>{t("joinChange")}</h2>
          <p>{t("joinText")}</p>
        </div>

        <button
          className="btn"
          onClick={() => openAuth("register")}
        >
          {t("joinEco")} →
        </button>
      </section>
    </>
  );

  const renderAuth = () => (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="brand auth-brand">
          <span className="brand-mark">🌿</span>
          EcoTrack
        </div>

        <span className="eyebrow">
          {authMode === "login"
            ? "WELCOME TO ECOTRACK"
            : "JOIN THE GREEN MOVEMENT"}
        </span>

        <h2>
          {authMode === "login"
            ? t("welcome")
            : t("createAccount")}
        </h2>

        <p>
          {authMode === "login"
            ? t("signInText")
            : t("registerText")}
        </p>

        <form onSubmit={handleAuth}>
          {authMode === "register" && (
            <div className="field">
              <label>{t("fullName")}</label>
              <input
                value={authForm.name}
                onChange={(e) =>
                  setAuthForm({
                    ...authForm,
                    name: e.target.value
                  })
                }
                placeholder={t("enterName")}
                required
              />
            </div>
          )}

          <div className="field">
            <label>{t("email")}</label>
            <input
              type="email"
              value={authForm.email}
              onChange={(e) =>
                setAuthForm({
                  ...authForm,
                  email: e.target.value
                })
              }
              placeholder={t("enterEmail")}
              required
            />
          </div>

          <div className="field">
            <label>{t("password")}</label>
            <input
              type="password"
              value={authForm.password}
              onChange={(e) =>
                setAuthForm({
                  ...authForm,
                  password: e.target.value
                })
              }
              placeholder={t("enterPassword")}
              required
            />
          </div>

          <button className="btn auth-submit" disabled={loading}>
            {loading
              ? t("pleaseWait")
              : authMode === "login"
                ? t("signIn")
                : t("create")}
          </button>
        </form>

        <p className="auth-switch">
          {authMode === "login"
            ? t("noAccount")
            : t("haveAccount")}{" "}

          <button
            onClick={() =>
              setAuthMode(
                authMode === "login" ? "register" : "login"
              )
            }
          >
            {authMode === "login"
              ? t("register")
              : t("login")}
          </button>
        </p>
      </div>
    </div>
  );

  return (
    <div className={`eco-app ${dark ? "dark" : "light"}`}>
      <header className="nav">
        <button
          className="brand"
          onClick={() =>
            setPage(token ? "dashboard" : "home")
          }
        >
          <span className="brand-mark">🌿</span>
          <span>EcoTrack</span>
        </button>

        <div className="nav-actions">
          <label
            className="language-label"
            htmlFor="eco-language"
          >
            {t("language")}
          </label>

          <select
            id="eco-language"
            className="language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>English</option>
            <option>Tamil</option>
            <option>Hindi</option>
            <option>Malayalam</option>
          </select>

          <button
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            title="Toggle theme"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          {token && user ? (
            <>
              <button
                className="btn secondary small nav-dashboard"
                onClick={() => setPage("dashboard")}
              >
                {t("dashboard")}
              </button>

              <button
                className="btn small nav-logout"
                onClick={logout}
              >
                {t("logout")}
              </button>
            </>
          ) : (
            <>
              <button
                className="btn secondary small"
                onClick={() => openAuth("login")}
              >
                {t("login")}
              </button>

              <button
                className="btn small"
                onClick={() => openAuth("register")}
              >
                {t("register")}
              </button>
            </>
          )}
        </div>
      </header>

      {page === "home" && renderHome()}
      {page === "auth" && renderAuth()}
      {page === "dashboard" && token && user && renderDashboard()}

      <footer className="footer">
        <div className="footer-brand">
          <span>🌿</span> EcoTrack
        </div>

        <p>{t("footer")}</p>
        <span>© {new Date().getFullYear()} EcoTrack</span>
      </footer>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
