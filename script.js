function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageName + '-page').classList.add('active');
    window.scrollTo(0, 0);
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function handleFileUpload() {
    const file = document.getElementById('fileInput').files[0];
    if (file) {
        document.getElementById('processingStatus').style.display = 'block';
        document.getElementById('reportResult').style.display = 'none';

        // Simulate processing delay
        setTimeout(() => {
            document.getElementById('processingStatus').style.display = 'none';
            document.getElementById('reportResult').style.display = 'block';

            const language = document.getElementById('languageSelect').value;
            const resultText = getResultText(language);
            document.getElementById('resultText').textContent = resultText;
        }, 2000);
    }
}

function getResultText(language) {
    const translations = {
        english: "A blood test checks the health of your blood and can find problems early. This test measured different things in your blood to make sure your body is working well.",
        hindi: "रक्त परीक्षण आपके रक्त के स्वास्थ्य की जांच करता है और समस्याओं का जल्दी पता लगाता है। इस परीक्षण ने यह सुनिश्चित करने के लिए आपके रक्त में विभिन्न चीजों को मापा कि आपका शरीर सही तरीके से काम कर रहा है।",
        tamil: "இரத்த பரிசோதனை உங்கள் இரத்தத்தின் ஆரோக்கியத்தை சரிபார்க்கிறது மற்றும் சிக்கல்களை முன்னதாக கண்டறியும். இந்த பரிசோதனை உங்கள் உடல் சரியாக செயல்படுகிறது என்பதை உறுதிசெய்ய உங்கள் இரத்தத்தில் பல்வேறு விஷயங்களை அளந்தது.",
        telugu: "రక్త పరీక్ష మీ రక్తం ఆరోగ్యాన్ని పరీక్షిస్తుంది మరియు సమస్యలను తొలుత గుర్తించగలదు. ఈ పరీక్ష మీ శరీరం సరిగ్గా పని చేస్తుందని నిశ్చితం చేయడానికి మీ రక్తంలో వివిధ విషయాలను కొలిచింది.",
        kannada: "ರಕ್ತ ಪರೀಕ್ಷೆ ನಿಮ್ಮ ರಕ್ತದ ಆರೋಗ್ಯವನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ ಮತ್ತು ಸಮಸ್ಯೆಗಳನ್ನು ಪ್ರಾರಂಭದಲ್ಲಿ ಕಂಡುಹಿಡಿಯುತ್ತದೆ. ಈ ಪರೀಕ್ಷೆಯು ನಿಮ್ಮ ಶರೀರ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ನಿಮ್ಮ ರಕ್ತದಲ್ಲಿ ವಿವಿಧ ವಿಷಯಗಳನ್ನು ಅಳೆದಿದೆ.",
        malayalam: "രക്ത പരിശോധന നിങ്ങളുടെ രക്തത്തിന്റെ ആരോഗ്യം പരിശോധിക്കുകയും പ്രശ്നങ്ങൾ നിർണ്ണയിക്കുകയും ചെയ്യുന്നു. ഈ പരിശോധനയ്ക്ക് നിങ്ങളുടെ ശരീരം നന്നായി പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കാൻ നിങ്ങളുടെ രക്തത്തിലെ വിവിധ കാര്യങ്ങൾ അളന്നു.",
        marathi: "रक्त चाचणी आपल्या रक्ताचे आरोग्य तपासते आणि समस्या लवकर शोधून काढते. या चाचणीने आपले शरीर योग्यरित्या कार्य करत आहे याची खात्री करण्यासाठी आपल्या रक्तातील विविध गोष्टी मोजल्या.",
        gujarati: "રક્ત પરીક્ષણ તમારા રક્તના આરોગ્યને તપાસે છે અને સમસ્યાઓને શોધી કાઢે છે. આ પરીક્ષણે તમારું શરીર યોગ્ય રીતે કામ કરી રહ્યું છે તેની ખાતરી કરવા તમારા રક્તમાં વિવિધ બાબતો માપી હતી.",
        bengali: "রক্ত পরীক্ষা আপনার রক্তের স্বাস্থ্য পরীক্ষা করে এবং সমস্যাগুলি তাড়াতাড়ি খুঁজে বের করে। এই পরীক্ষায় আপনার শরীর সঠিকভাবে কাজ করছে তা নিশ্চিত করতে আপনার রক্তে বিভিন্ন জিনিস পরিমাপ করা হয়েছে।",
        punjabi: "ਖੂਨ ਦੀ ਜਾਂਚ ਤੁਹਾਡੇ ਖੂਨ ਦੀ ਸਿਹਤ ਦਾ ਪਰੀਖਣ ਕਰਦੀ ਹੈ ਅਤੇ ਸਮੱਸਿਆਵਾਂ ਨੂੰ ਜਲਦੀ ਖੋਜ ਲਵਦੀ ਹੈ। ਇਸ ਪਰੀਖਣ ਨੇ ਤੁਹਾਡਾ ਸਰੀਰ ਸਹੀ ਢੰਗ ਨਾਲ ਕੰਮ ਕਰ ਰਿਹਾ ਹੈ ਇਹ ਯਕੀਨੀ ਬਣਾਉਣ ਲਈ ਤੁਹਾਡੇ ਖੂਨ ਵਿੱਚ ਵੱਖ-ਵੱਖ ਚੀਜ਼ਾਂ ਦਾ ਮਾਪ ਲਿਆ।"
    };
    return translations[language] || translations.english;
}

function resetDemo() {
    document.getElementById('fileInput').value = '';
    document.getElementById('reportResult').style.display = 'none';
    document.getElementById('processingStatus').style.display = 'none';
    document.getElementById('languageSelect').value = 'english';
}