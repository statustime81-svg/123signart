import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

export type Language = 'en' | 'hi'

const translations: Record<string, string> = {
  // Navigation and shared actions
  'Home': 'होम',
  'Services': 'सेवाएँ',
  'Our Work': 'हमारा काम',
  'Images': 'तस्वीरें',
  'Our Process': 'हमारी प्रक्रिया',
  'About Us': 'हमारे बारे में',
  'Contact': 'संपर्क',
  'Get a Quote': 'कोटेशन लें',
  'Quote': 'कोटेशन',
  'Call Us': 'कॉल करें',
  'WhatsApp': 'व्हाट्सऐप',
  'Language': 'भाषा',
  'English': 'अंग्रेज़ी',
  'Hindi': 'हिन्दी',
  'Open menu': 'मेन्यू खोलें',
  'Close menu': 'मेन्यू बंद करें',
  'Explore Services': 'सेवाएँ देखें',
  'Explore Our Work': 'हमारा काम देखें',
  'Explore All Services': 'सभी सेवाएँ देखें',
  'View All Services': 'सभी सेवाएँ देखें',
  'Get In Touch': 'संपर्क करें',
  'Contact Us': 'संपर्क करें',
  'Start Your Project': 'अपना प्रोजेक्ट शुरू करें',
  'Discuss Your Project': 'अपने प्रोजेक्ट पर चर्चा करें',
  'Discuss your project': 'अपने प्रोजेक्ट पर चर्चा करें',
  'Send Enquiry': 'पूछताछ भेजें',
  'SEND ENQUIRY': 'पूछताछ भेजें',
  'GET A QUOTE': 'कोटेशन लें',
  'EXPLORE SERVICES': 'सेवाएँ देखें',
  'EXPLORE ALL SERVICES': 'सभी सेवाएँ देखें',
  'EXPLORE SERVICE': 'सेवा देखें',
  'DISCUSS YOUR PROJECT': 'अपने प्रोजेक्ट पर चर्चा करें',
  'GET IN TOUCH': 'संपर्क करें',
  'LET’S WORK TOGETHER': 'आइए साथ काम करें',
  "LET'S WORK TOGETHER": 'आइए साथ काम करें',
  "LET'S CREATE SOMETHING AMAZING": 'कुछ शानदार बनाते हैं',
  'BACK TO HOME': 'होम पर वापस जाएँ',
  'Back to Services': 'सेवाओं पर वापस जाएँ',
  'Watch Our Work': 'हमारा काम देखें',
  'See Our Work': 'हमारा काम देखें',
  'SCROLL': 'नीचे जाएँ',
  'SCROLL TO EXPLORE': 'देखने के लिए नीचे जाएँ',

  // Brand and location
  'ALL WORK ADVANCE SOLUTION': 'हर काम का उन्नत समाधान',
  'Bhagalpur, Bihar': 'भागलपुर, बिहार',
  'Bhagalpur, Bihar, India': 'भागलपुर, बिहार, भारत',
  'Serving Bhagalpur and nearby areas': 'भागलपुर और आसपास के क्षेत्रों में सेवाएँ',
  'Serving businesses across Bhagalpur and nearby areas.': 'भागलपुर और आसपास के क्षेत्रों के व्यवसायों को सेवाएँ प्रदान करते हैं।',
  'Based in Bhagalpur, Bihar': 'भागलपुर, बिहार में सेवाएँ',
  'Open Bhagalpur on Google Maps': 'गूगल मैप्स पर भागलपुर देखें',
  'View Bhagalpur Map': 'भागलपुर का नक्शा देखें',
  'Location': 'स्थान',
  'Service Area': 'सेवा क्षेत्र',

  // Footer
  'About 123SIGNART': '123SIGNART के बारे में',
  'Quick Links': 'ज़रूरी लिंक',
  'Our Services': 'हमारी सेवाएँ',
  'Working Hours': 'कार्य समय',
  'Monday – Saturday': 'सोमवार – शनिवार',
  'Contact us for project assistance.': 'प्रोजेक्ट से जुड़ी सहायता के लिए संपर्क करें।',
  'Designed for creative brands.': 'रचनात्मक ब्रांड्स के लिए बनाया गया।',
  'All rights reserved.': 'सर्वाधिकार सुरक्षित।',
  'DISCOVER MORE': 'और जानें',
  'CREATIVE SIGNAGE. POWERFUL BRANDING.': 'रचनात्मक साइनेज। प्रभावशाली ब्रांडिंग।',
  'Transforming ideas into impactful signage and premium branding solutions.': 'विचारों को प्रभावशाली साइनेज और प्रीमियम ब्रांडिंग समाधानों में बदलते हैं।',
  'We transform creative ideas into impactful signage and premium branding solutions that help businesses stand out from the crowd.': 'हम रचनात्मक विचारों को प्रभावशाली साइनेज और प्रीमियम ब्रांडिंग समाधानों में बदलते हैं, जिससे व्यवसाय अलग पहचान बना सकें।',
  'Business Enquiries': 'व्यावसायिक पूछताछ',
  'Chat with our team': 'हमारी टीम से चैट करें',

  // Home and shared section headings
  'PREMIUM SIGNAGE SOLUTIONS': 'प्रीमियम साइनेज समाधान',
  'WHAT WE DO': 'हम क्या करते हैं',
  'OUR CREATIVE': 'हमारे रचनात्मक',
  'SOLUTIONS.': 'समाधान।',
  'From precision fabrication to illuminated brand experiences, we create signage that makes businesses impossible to ignore.': 'सटीक फैब्रिकेशन से लेकर रोशनी वाले ब्रांड अनुभवों तक, हम ऐसा साइनेज बनाते हैं जो आपके व्यवसाय को खास पहचान देता है।',
  'Why Choose Us': 'हमें क्यों चुनें',
  'Testimonials': 'ग्राहकों की राय',
  'Frequently Asked Questions': 'अक्सर पूछे जाने वाले सवाल',
  'Have a project in mind?': 'क्या आपके पास कोई प्रोजेक्ट है?',
  'Need signage for your brand?': 'अपने ब्रांड के लिए साइनेज चाहिए?',
  'Every detail tells a story.': 'हर छोटी बात एक कहानी कहती है।',
  'A visual collection of the signs, details, materials and creative work that bring every brand to life.': 'साइनेज, डिटेल्स, मटेरियल और रचनात्मक काम का संग्रह, जो हर ब्रांड को पहचान देता है।',
  'Visual stories': 'दृश्य कहानियाँ',
  'Beyond Signage.': 'साइनेज से आगे।',
  'Pure Craft.': 'बेहतरीन कारीगरी।',
  'THE 123SIGNART FILM ROOM': '123SIGNART फिल्म रूम',
  'Work in Motion.': 'काम की झलकियाँ।',
  'Explore our signage work in motion.': 'हमारे साइनेज कार्य को वीडियो में देखें।',

  // Service names and categories
  'Flex & Digital Printing': 'फ्लेक्स और डिजिटल प्रिंटिंग',
  'Banner Printing': 'बैनर प्रिंटिंग',
  'Acrylic Letters & Boards': 'ऐक्रेलिक लेटर और बोर्ड',
  '3D LED Letters': '3D LED लेटर',
  'Glow Sign Boards': 'ग्लो साइन बोर्ड',
  'ACP Fabrication & Elevation': 'ACP फैब्रिकेशन और एलिवेशन',
  'Neon Signs': 'नियॉन साइन',
  'Metal & Steel Letters': 'मेटल और स्टील लेटर',
  'Vinyl Printing': 'विनाइल प्रिंटिंग',
  'Visiting Cards': 'विजिटिंग कार्ड',
  'Name Plates': 'नेम प्लेट',
  'Laser Cutting': 'लेज़र कटिंग',
  'CNC Cutting': 'CNC कटिंग',
  'Radium Cutting': 'रेडियम कटिंग',
  '2D & 3D Digital Boards': '2D और 3D डिजिटल बोर्ड',
  'SIGNAGE': 'साइनेज',
  'PRINTING': 'प्रिंटिंग',
  'PRINTING SOLUTIONS': 'प्रिंटिंग समाधान',
  'ILLUMINATED SIGNAGE': 'रोशनी वाला साइनेज',
  'PREMIUM SIGNAGE': 'प्रीमियम साइनेज',
  'ARCHITECTURAL SIGNAGE': 'आर्किटेक्चरल साइनेज',
  'FABRICATION': 'फैब्रिकेशन',
  'CUTTING SOLUTIONS': 'कटिंग समाधान',
  'DIGITAL SIGNAGE': 'डिजिटल साइनेज',
  'CUSTOM SIGNAGE': 'कस्टम साइनेज',
  'BUSINESS PRINTING': 'बिज़नेस प्रिंटिंग',
  'CUTTING': 'कटिंग',
  'OUR SERVICES': 'हमारी सेवाएँ',
  'COMPLETE SIGNAGE & BRANDING SOLUTIONS.': 'संपूर्ण साइनेज और ब्रांडिंग समाधान।',
  'Explore our complete range of creative signage, printing and fabrication solutions designed to make your brand stand out.': 'अपने ब्रांड को अलग पहचान देने वाले साइनेज, प्रिंटिंग और फैब्रिकेशन समाधानों की पूरी रेंज देखें।',
  'EXPLORE MORE': 'और देखें',
  'Related Services': 'अन्य संबंधित सेवाएँ',
  'SERVICE OVERVIEW': 'सेवा की जानकारी',
  'WHAT WE OFFER': 'हम क्या प्रदान करते हैं',
  'Service Features': 'सेवा की विशेषताएँ',
  'HOW IT WORKS': 'यह कैसे काम करता है',
  'From your idea to reality.': 'आपके विचार से वास्तविकता तक।',
  'Related Services.': 'अन्य संबंधित सेवाएँ।',
  'Explore more signage and branding solutions to find the right fit for your business.': 'अपने व्यवसाय के लिए सही साइनेज और ब्रांडिंग समाधान चुनने हेतु अन्य सेवाएँ देखें।',
  'Creative Signage Solutions': 'रचनात्मक साइनेज समाधान',
  'Give your brand a distinctive identity.': 'अपने ब्रांड को एक अलग पहचान दें।',
  'Have a unique signage idea? Let’s bring it to life.': 'कोई खास साइनेज आइडिया है? आइए उसे हकीकत बनाते हैं।',

  // Service descriptions
  'High-quality large format printing for impactful branding.': 'प्रभावशाली ब्रांडिंग के लिए उच्च गुणवत्ता वाली बड़े आकार की प्रिंटिंग।',
  'Custom banners for events, promotions and brand visibility.': 'कार्यक्रमों, प्रचार और ब्रांड की पहचान के लिए कस्टम बैनर।',
  'Premium acrylic signage for a modern professional look.': 'आधुनिक और पेशेवर लुक के लिए प्रीमियम ऐक्रेलिक साइनेज।',
  'Eye-catching 3D LED signage for high brand impact.': 'ब्रांड को खास पहचान देने वाले आकर्षक 3D LED साइनेज।',
  'Bright and long-lasting glow boards for maximum visibility.': 'बेहतर दृश्यता के लिए चमकदार और टिकाऊ ग्लो बोर्ड।',
  'ACP cladding, facades and modern elevation branding.': 'ACP क्लैडिंग, फसाड और आधुनिक एलिवेशन ब्रांडिंग।',
  'Custom neon signage that adds style and uniqueness.': 'स्टाइल और अलग पहचान देने वाले कस्टम नियॉन साइनेज।',
  'Durable premium metal lettering for lasting identity.': 'लंबे समय तक टिकने वाली पहचान के लिए प्रीमियम मेटल लेटरिंग।',
  'Versatile vinyl printing for walls, vehicles and branding.': 'दीवारों, वाहनों और ब्रांडिंग के लिए उपयोगी विनाइल प्रिंटिंग।',
  'Professional visiting cards that represent your brand.': 'आपके ब्रांड का प्रतिनिधित्व करने वाले पेशेवर विज़िटिंग कार्ड।',
  'Custom name plates for offices, homes and commercial spaces.': 'ऑफिस, घर और व्यावसायिक स्थानों के लिए कस्टम नेम प्लेट।',
  'Precise laser cutting for intricate designs and shapes.': 'बारीक डिज़ाइन और आकारों के लिए सटीक लेज़र कटिंग।',
  'Advanced CNC cutting for accurate, detailed fabrication.': 'सटीक और बारीक फैब्रिकेशन के लिए आधुनिक CNC कटिंग।',
  'Reflective radium cutting for high-visibility signage.': 'बेहतर दृश्यता वाले साइनेज के लिए रिफ्लेक्टिव रेडियम कटिंग।',
  'Dynamic digital boards for modern business branding.': 'आधुनिक बिज़नेस ब्रांडिंग के लिए डायनामिक डिजिटल बोर्ड।',
  'Creative and high-quality printing solutions for your brand.': 'आपके ब्रांड के लिए रचनात्मक और उच्च गुणवत्ता वाले प्रिंटिंग समाधान।',
  'Premium acrylic signage with a polished brand finish.': 'प्रीमियम फिनिश वाले ऐक्रेलिक साइनेज।',
  'Eye-catching illuminated letters for modern spaces.': 'आधुनिक स्थानों के लिए आकर्षक रोशनी वाले लेटर।',
  'Contemporary ACP elevation and exterior branding.': 'आधुनिक ACP एलिवेशन और बाहरी ब्रांडिंग।',
  'Bright illuminated boards designed for strong visibility.': 'बेहतर दृश्यता के लिए डिज़ाइन किए गए चमकदार बोर्ड।',
  'Precision cutting for creative signage and custom designs.': 'रचनात्मक साइनेज और कस्टम डिज़ाइन के लिए सटीक कटिंग।',
  'Professional print materials for your business identity.': 'आपकी व्यावसायिक पहचान के लिए पेशेवर प्रिंट सामग्री।',

  // Contact page and form
  "Let's Create": 'आइए बनाते हैं',
  'Something Bold.': 'कुछ शानदार।',
  'Have a signage or branding project in mind? Tell us what you are looking for. Our team is ready to turn your ideas into something remarkable.': 'क्या आपके मन में साइनेज या ब्रांडिंग का कोई प्रोजेक्ट है? हमें अपनी ज़रूरत बताइए। हमारी टीम आपके विचारों को खास रूप देने के लिए तैयार है।',
  "LET'S BUILD YOUR BRAND": 'आइए आपके ब्रांड को पहचान दें',
  'START A CONVERSATION': 'बातचीत शुरू करें',
  '123SIGNART / CONTACT': '123SIGNART / संपर्क',
  'CONTACT DETAILS': 'संपर्क विवरण',
  "Let's Talk": 'आइए बात करें',
  'About Your': 'आपके',
  'Project.': 'प्रोजेक्ट के बारे में।',
  'Have questions or need a custom signage solution? Connect with our team and let\'s discuss your requirements.': 'कोई सवाल है या कस्टम साइनेज समाधान चाहिए? हमारी टीम से जुड़ें और अपनी ज़रूरतों पर चर्चा करें।',
  'Get in touch for project discussions and custom requirements.': 'प्रोजेक्ट और आपकी खास ज़रूरतों पर चर्चा के लिए संपर्क करें।',
  "WE'RE HERE TO HELP YOU": 'हम आपकी सहायता के लिए यहाँ हैं',
  'PROJECT ENQUIRY': 'प्रोजेक्ट पूछताछ',
  'Tell Us Your': 'हमें अपना',
  'Idea.': 'आइडिया बताइए।',
  'Share a few details about your project. Our team will connect with you to understand your requirements.': 'अपने प्रोजेक्ट की कुछ जानकारी साझा करें। हमारी टीम आपकी ज़रूरतों को समझने के लिए आपसे संपर्क करेगी।',
  'FULL NAME *': 'पूरा नाम *',
  'PHONE NUMBER *': 'फोन नंबर *',
  'SELECT SERVICE *': 'सेवा चुनें *',
  'APPROXIMATE SIZE': 'अनुमानित आकार',
  '(OPTIONAL)': '(वैकल्पिक)',
  'PROJECT DETAILS *': 'प्रोजेक्ट का विवरण *',
  'Enter your name': 'अपना नाम दर्ज करें',
  'Enter 10 digit number': '10 अंकों का नंबर दर्ज करें',
  'Choose a service': 'सेवा चुनें',
  'Example: 10 x 5 feet': 'उदाहरण: 10 x 5 फीट',
  'Tell us about your project and requirements...': 'अपने प्रोजेक्ट और ज़रूरतों के बारे में बताइए...',
  'Enquiry Submitted!': 'आपकी पूछताछ भेज दी गई!',
  'Your enquiry has been saved successfully. You can also share your project details directly with our team on WhatsApp.': 'आपकी पूछताछ सफलतापूर्वक सेव हो गई है। आप WhatsApp पर भी अपनी जानकारी सीधे हमारी टीम को भेज सकते हैं।',
  'CONTINUE ON WHATSAPP': 'WhatsApp पर आगे बढ़ें',
  'SUBMIT ANOTHER ENQUIRY': 'एक और पूछताछ भेजें',
  'SUBMITTING...': 'भेजा जा रहा है...',
  'Your project details will be shared securely with our team.': 'आपके प्रोजेक्ट की जानकारी हमारी टीम के साथ सुरक्षित रूप से साझा की जाएगी।',
  'Something went wrong. Please try again.': 'कुछ गड़बड़ हुई। कृपया फिर से कोशिश करें।',

  // About and process sections
  'Our Values': 'हमारे मूल्य',
  'OUR STORY': 'हमारी कहानी',
  'OUR APPROACH': 'हमारा तरीका',
  'Our Mission': 'हमारा उद्देश्य',
  'Our Vision': 'हमारा विज़न',
  'Share Your Idea': 'अपना विचार साझा करें',
  'Planning & Design': 'योजना और डिज़ाइन',
  'Production': 'निर्माण',
  'Quality & Delivery': 'गुणवत्ता और डिलीवरी',
  'Tell us about your business, design preferences, purpose and signage requirements.': 'अपने व्यवसाय, डिज़ाइन पसंद, उद्देश्य और साइनेज की ज़रूरतों के बारे में बताइए।',
  'We understand your requirements and prepare the right design, size and material plan.': 'हम आपकी ज़रूरतों को समझकर सही डिज़ाइन, आकार और सामग्री की योजना बनाते हैं।',
  'Our team carefully creates your signage using suitable materials and professional techniques.': 'हमारी टीम उपयुक्त सामग्री और पेशेवर तकनीकों से आपका साइनेज तैयार करती है।',
  'We check the final product and coordinate delivery or installation as required.': 'हम अंतिम उत्पाद की जाँच करते हैं और ज़रूरत के अनुसार डिलीवरी या इंस्टॉलेशन का समन्वय करते हैं।',

  // Generic buttons, errors and status labels
  'Try again': 'फिर से कोशिश करें',
  'Loading...': 'लोड हो रहा है...',
  'No questions found': 'कोई सवाल नहीं मिला',
  'Close image viewer': 'इमेज व्यूअर बंद करें',
  'Previous image': 'पिछली तस्वीर',
  'Next image': 'अगली तस्वीर',
  'Previous banner': 'पिछला बैनर',
  'Show banner 1': 'बैनर 1 दिखाएँ',
  'Show banner 2': 'बैनर 2 दिखाएँ',
  'Show banner 3': 'बैनर 3 दिखाएँ',

  // Home, about, portfolio and brand messaging
  'Bringing ideas to life through creative signage and customised branding solutions.': 'रचनात्मक साइनेज और कस्टम ब्रांडिंग समाधानों के ज़रिए विचारों को साकार करते हैं।',
  'Creative signage, printing and branding solutions that help businesses make a strong visual impression.': 'रचनात्मक साइनेज, प्रिंटिंग और ब्रांडिंग समाधान जो व्यवसायों को प्रभावशाली पहचान देते हैं।',
  'Complete signage solutions': 'संपूर्ण साइनेज समाधान',
  'Complete Signage & Branding Solutions': 'संपूर्ण साइनेज और ब्रांडिंग समाधान',
  'Premium Signage & Branding Solutions': 'प्रीमियम साइनेज और ब्रांडिंग समाधान',
  'Designed Around Your Brand': 'आपके ब्रांड के अनुसार डिज़ाइन',
  'What Drives Us': 'हमारी प्रेरणा',
  'Our Values Define': 'हमारे मूल्य तय करते हैं',
  'Who We Are': 'हम कौन हैं',
  'Our Work.': 'हमारा काम।',
  'A clear process.': 'एक स्पष्ट प्रक्रिया।',
  'A thoughtful result.': 'एक सोच-समझकर तैयार किया गया परिणाम।',
  'Every detail has a purpose.': 'हर विवरण का एक उद्देश्य है।',
  'Every project tells a story. Discover what our clients say about their experience with 123SIGNART.': 'हर प्रोजेक्ट एक कहानी कहता है। जानिए हमारे ग्राहक 123SIGNART के साथ अपने अनुभव के बारे में क्या कहते हैं।',
  'Explore our signage and branding projects that showcase our creativity, craftsmanship and attention to detail.': 'हमारे साइनेज और ब्रांडिंग प्रोजेक्ट देखें, जिनमें हमारी रचनात्मकता, कारीगरी और बारीकियों पर ध्यान दिखाई देता है।',
  'Explore our signage projects, creative installations and branding solutions designed to make businesses stand out.': 'हमारे साइनेज प्रोजेक्ट, रचनात्मक इंस्टॉलेशन और ब्रांडिंग समाधान देखें, जो व्यवसायों को अलग पहचान देते हैं।',
  'A showcase of our signage and branding work across different categories, materials and creative styles.': 'विभिन्न श्रेणियों, सामग्रियों और रचनात्मक शैलियों में हमारे साइनेज और ब्रांडिंग कार्य की झलक।',
  'Explore image gallery': 'तस्वीरों की गैलरी देखें',
  'OUR PORTFOLIO': 'हमारा पोर्टफोलियो',
  'SELECTED WORK': 'चुना हुआ काम',
  'PROJECT SHOWCASE': 'प्रोजेक्ट की झलक',
  'No projects found.': 'कोई प्रोजेक्ट नहीं मिला।',
  'HOVER TO EXPLORE': 'देखने के लिए होवर करें',
  'WHAT WE CREATE': 'हम क्या बनाते हैं',
  'OUR WORKFLOW': 'हमारी कार्य प्रक्रिया',
  'WHY 123SIGNART': '123SIGNART क्यों',
  'BE SEEN.': 'सबकी नज़र में रहें।',
  'VISIBLE.': 'दिखें।',
  'IMPACT.': 'प्रभाव छोड़ें।',
  'Brands Visible.': 'ब्रांड को पहचान दें।',
  'CREATIVE': 'रचनात्मक',
  'CRAFTSMANSHIP': 'कारीगरी',
  'Craftsmanship.': 'कारीगरी।',
  'Bringing Your': 'आपके ब्रांड को',
  'to Life.': 'नई पहचान देते हैं।',
  'LET\'S CREATE SOMETHING': 'आइए कुछ बनाते हैं',
  'HAVE AN IDEA? LET\'S MAKE SOMETHING MEMORABLE.': 'कोई आइडिया है? आइए कुछ यादगार बनाते हैं।',
  'Talk to our signage experts.': 'हमारे साइनेज विशेषज्ञों से बात करें।',
  'Write to us about your project.': 'अपने प्रोजेक्ट के बारे में हमें लिखें।',
  'Get Instant Response': 'तुरंत जवाब पाएँ',
  'Have a similar project in mind? Let\'s create something remarkable for your business.': 'ऐसा ही कोई प्रोजेक्ट सोच रहे हैं? आइए आपके व्यवसाय के लिए कुछ खास बनाते हैं।',
  'Have a project in mind? We’re here to help!': 'क्या आपके पास कोई प्रोजेक्ट है? हम मदद के लिए तैयार हैं!',
  'Have a project in mind? Let’s make it stand out.': 'क्या आपके पास कोई प्रोजेक्ट है? आइए उसे अलग पहचान दें।',
  'Everything you need to': 'आपको जो कुछ चाहिए',
  'Frequently asked': 'अक्सर पूछे जाने वाले',
  'Answers.': 'जवाब।',
  'GOT QUESTIONS?': 'कोई सवाल है?',
  'Got Questions?': 'कोई सवाल है?',
  'HAVE A QUESTION?': 'कोई सवाल है?',
  'STILL HAVE QUESTIONS?': 'क्या अभी भी सवाल हैं?',
  'Ask Any Question': 'कोई भी सवाल पूछें',
  'Find answers to common questions about our signage and branding services, process and project requirements.': 'हमारी साइनेज और ब्रांडिंग सेवाओं, प्रक्रिया और प्रोजेक्ट की ज़रूरतों से जुड़े आम सवालों के जवाब पाएँ।',
  'Find answers to common questions about our signage, printing and branding services.': 'हमारी साइनेज, प्रिंटिंग और ब्रांडिंग सेवाओं से जुड़े आम सवालों के जवाब पाएँ।',
  'Explore the questions below to learn more about our services and project enquiry process.': 'हमारी सेवाओं और प्रोजेक्ट पूछताछ प्रक्रिया के बारे में जानने के लिए नीचे दिए गए सवाल देखें।',
  'Write your question': 'अपना सवाल लिखें',
  'Your enquiry details are ready. WhatsApp has been opened so you can send your requirements to our team.': 'आपकी पूछताछ तैयार है। WhatsApp खुल गया है, जहाँ आप अपनी ज़रूरतें हमारी टीम को भेज सकते हैं।',
  'Share your project details directly.': 'अपने प्रोजेक्ट की जानकारी सीधे साझा करें।',
  'Tell Us About Your Requirements': 'अपनी ज़रूरतें बताइए',
  'Select Service': 'सेवा चुनें',
  'Select a service': 'एक सेवा चुनें',
  'Email Address': 'ईमेल पता',
  'Phone Number': 'फोन नंबर',
  'Your Name': 'आपका नाम',

  // Service detail page sections, button labels and trust points
  'Custom Solutions': 'कस्टम समाधान',
  'Made around your brand': 'आपके ब्रांड के अनुसार',
  'Quality Focused': 'गुणवत्ता पर ध्यान',
  'Attention to every detail': 'हर विवरण पर ध्यान',
  'Creative Execution': 'रचनात्मक कार्यान्वयन',
  'From concept to creation': 'विचार से निर्माण तक',
  '404 — SERVICE NOT FOUND': '404 — सेवा नहीं मिली',
  'Service not found.': 'सेवा नहीं मिली।',
  'The service you\'re looking for may have been moved.': 'आप जिस सेवा को खोज रहे हैं, हो सकता है उसका पेज बदल गया हो।',
  'HOME': 'होम',
  'SERVICES': 'सेवाएँ',
  'Explore Service': 'सेवा देखें',
  'Give your brand a': 'अपने ब्रांड को दें',
  'distinctive identity.': 'एक अलग पहचान।',
  'At 123SIGNART, we understand your business requirements and help you choose suitable designs, materials and finishing. Our goal is to create signage that communicates your brand clearly and professionally.': '123SIGNART में हम आपके व्यवसाय की ज़रूरतों को समझते हैं और उपयुक्त डिज़ाइन, सामग्री तथा फिनिश चुनने में मदद करते हैं। हमारा उद्देश्य ऐसा साइनेज बनाना है जो आपके ब्रांड को स्पष्ट और पेशेवर ढंग से प्रस्तुत करे।',
  'From the first conversation to the final installation.': 'पहली बातचीत से लेकर अंतिम इंस्टॉलेशन तक।',
  'We follow a clear process.': 'हम एक स्पष्ट प्रक्रिया अपनाते हैं।',
  'We keep the project journey organised, from the first conversation to the final handover.': 'पहली बातचीत से लेकर अंतिम सुपुर्दगी तक हम प्रोजेक्ट की पूरी प्रक्रिया व्यवस्थित रखते हैं।',
  'Custom banner sizes': 'बैनर के कस्टम आकार',
  'Promotional banner designs': 'प्रचार के लिए बैनर डिज़ाइन',
  'Event and advertising banners': 'कार्यक्रम और विज्ञापन बैनर',
  'Indoor and outdoor display options': 'इनडोर और आउटडोर डिस्प्ले विकल्प',
  'Custom acrylic lettering': 'कस्टम ऐक्रेलिक लेटरिंग',
  'Different shapes and sizes': 'अलग-अलग आकार और माप',
  'Custom branding layouts': 'कस्टम ब्रांडिंग लेआउट',
  'Suitable for indoor and outdoor signage': 'इनडोर और आउटडोर साइनेज के लिए उपयुक्त',
  'Custom 3D lettering': 'कस्टम 3D लेटरिंग',
  'Illuminated signage options': 'रोशनी वाले साइनेज विकल्प',
  'Brand-focused designs': 'ब्रांड के अनुसार डिज़ाइन',
  'Custom dimensions and layouts': 'कस्टम माप और लेआउट',
  'Custom board designs': 'कस्टम बोर्ड डिज़ाइन',
  'Illuminated display options': 'रोशनी वाले डिस्प्ले विकल्प',
  'Business logo integration': 'बिज़नेस लोगो का समावेश',
  'Custom sizes and layouts': 'कस्टम आकार और लेआउट',
  'Custom ACP panel layouts': 'कस्टम ACP पैनल लेआउट',
  'Exterior elevation concepts': 'बाहरी एलिवेशन कॉन्सेप्ट',
  'Business frontage design': 'व्यवसाय के फ्रंट का डिज़ाइन',
  'Custom finishing options': 'कस्टम फिनिशिंग विकल्प',
  'Custom text and logo designs': 'कस्टम टेक्स्ट और लोगो डिज़ाइन',
  'Decorative signage concepts': 'डेकोरेटिव साइनेज कॉन्सेप्ट',
  'Custom shapes and layouts': 'कस्टम आकार और लेआउट',
  'Business and interior branding': 'बिज़नेस और इंटीरियर ब्रांडिंग',
  'Custom metal lettering': 'कस्टम मेटल लेटरिंग',
  'Different lettering styles': 'अलग-अलग लेटरिंग स्टाइल',
  'Logo and name fabrication': 'लोगो और नाम का फैब्रिकेशन',
  'Custom vinyl graphics': 'कस्टम विनाइल ग्राफिक्स',
  'Logo and text printing': 'लोगो और टेक्स्ट प्रिंटिंग',
  'Promotional designs': 'प्रमोशनल डिज़ाइन',
  'Custom card layouts': 'कस्टम कार्ड लेआउट',
  'Business logo and details': 'बिज़नेस लोगो और विवरण',
  'Different design styles': 'अलग-अलग डिज़ाइन स्टाइल',
  'Personalised printing': 'पर्सनलाइज़्ड प्रिंटिंग',
  'Custom text and layouts': 'कस्टम टेक्स्ट और लेआउट',
  'Different size options': 'अलग-अलग आकार के विकल्प',
  'Personalised designs': 'पर्सनलाइज़्ड डिज़ाइन',
  'Office and residential applications': 'ऑफिस और आवासीय उपयोग',
  'Custom shape cutting': 'कस्टम शेप कटिंग',
  'Detailed design patterns': 'बारीक डिज़ाइन पैटर्न',
  'Letter and logo cutting': 'लेटर और लोगो कटिंग',
  'Custom cutting patterns': 'कस्टम कटिंग पैटर्न',
  'Panel and shape cutting': 'पैनल और शेप कटिंग',
  'Logo and lettering elements': 'लोगो और लेटरिंग एलिमेंट',
  'Custom reflective graphics': 'कस्टम रिफ्लेक्टिव ग्राफिक्स',
  'Letter and number cutting': 'लेटर और नंबर कटिंग',
  'Custom 2D and 3D layouts': 'कस्टम 2D और 3D लेआउट',
  'Different display dimensions': 'अलग-अलग डिस्प्ले माप',

  // Service description and overview translations
  'Eye-catching banners for promotions, events and business advertising.': 'प्रचार, कार्यक्रमों और व्यावसायिक विज्ञापन के लिए आकर्षक बैनर।',
  'Professional acrylic signage for modern business identities.': 'आधुनिक व्यावसायिक पहचान के लिए पेशेवर ऐक्रेलिक साइनेज।',
  'Three-dimensional illuminated letters for standout branding.': 'अलग पहचान वाली ब्रांडिंग के लिए त्रि-आयामी रोशनी वाले लेटर।',
  'Illuminated sign boards for business visibility.': 'व्यवसाय की दृश्यता बढ़ाने के लिए रोशनी वाले साइन बोर्ड।',
  'Modern ACP fabrication for professional exterior appearances.': 'पेशेवर बाहरी लुक के लिए आधुनिक ACP फैब्रिकेशन।',
  'Creative neon-style signage for distinctive spaces.': 'अलग पहचान वाले स्थानों के लिए रचनात्मक नियॉन-स्टाइल साइनेज।',
  'Distinctive metal lettering for business signage.': 'व्यावसायिक साइनेज के लिए खास मेटल लेटरिंग।',
  'Custom vinyl graphics for branding and display applications.': 'ब्रांडिंग और डिस्प्ले के लिए कस्टम विनाइल ग्राफिक्स।',
  'Professional visiting cards for your business identity.': 'आपकी व्यावसायिक पहचान के लिए पेशेवर विज़िटिंग कार्ड।',
  'Custom name plates for offices, homes and workplaces.': 'ऑफिस, घर और कार्यस्थलों के लिए कस्टम नेम प्लेट।',
  'Precision-oriented cutting for customised designs.': 'कस्टम डिज़ाइन के लिए सटीक कटिंग।',
  'Custom CNC cutting for signage and fabrication designs.': 'साइनेज और फैब्रिकेशन डिज़ाइन के लिए कस्टम CNC कटिंग।',
  'Custom radium graphics and lettering for display applications.': 'डिस्प्ले के लिए कस्टम रेडियम ग्राफिक्स और लेटरिंग।',
  'Custom 2D and 3D boards for business branding.': 'बिज़नेस ब्रांडिंग के लिए कस्टम 2D और 3D बोर्ड।',
  'Flex and digital printing are useful for promotional graphics, business advertising, display materials and custom branding requirements.': 'फ्लेक्स और डिजिटल प्रिंटिंग का उपयोग प्रचार ग्राफिक्स, बिज़नेस विज्ञापन, डिस्प्ले सामग्री और कस्टम ब्रांडिंग के लिए किया जाता है।',
  'Banner printing helps businesses communicate promotions, offers, announcements and brand messages through customised printed displays.': 'बैनर प्रिंटिंग व्यवसायों को कस्टम प्रिंटेड डिस्प्ले के माध्यम से प्रचार, ऑफर, घोषणाएँ और ब्रांड संदेश दिखाने में मदद करती है।',
  'Acrylic letters and boards offer a clean and modern appearance for shop fronts, offices, reception areas and business branding.': 'ऐक्रेलिक लेटर और बोर्ड दुकानों, ऑफिस, रिसेप्शन और बिज़नेस ब्रांडिंग के लिए साफ़ और आधुनिक लुक देते हैं।',
  '3D LED letters combine dimensional lettering with illumination to create visible and distinctive business signage.': '3D LED लेटर में त्रि-आयामी लेटरिंग और रोशनी का संयोजन होता है, जिससे व्यवसाय का साइनेज साफ़ और अलग दिखाई देता है।',
  'Glow sign boards are designed to display business names, logos and messages with illumination for better visibility.': 'ग्लो साइन बोर्ड व्यवसाय के नाम, लोगो और संदेश को रोशनी के साथ दिखाने के लिए बनाए जाते हैं, जिससे दृश्यता बेहतर होती है।',
  'ACP fabrication and elevation work can be used to create structured exterior surfaces and business-front branding.': 'ACP फैब्रिकेशन और एलिवेशन का उपयोग बाहरी सतहों और व्यवसाय के फ्रंट की ब्रांडिंग तैयार करने के लिए किया जाता है।',
  'Neon signs can add a decorative and expressive touch to business spaces, interiors, displays and branding environments.': 'नियॉन साइन व्यवसायिक स्थानों, इंटीरियर, डिस्प्ले और ब्रांडिंग में सजावटी और आकर्षक प्रभाव जोड़ सकते हैं।',
  'Metal and steel letters provide a structured lettering style for business names, logos and professional signage applications.': 'मेटल और स्टील लेटर व्यवसाय के नाम, लोगो और पेशेवर साइनेज के लिए मजबूत और व्यवस्थित लेटरिंग प्रदान करते हैं।',
  'Vinyl printing is used for customised graphics, promotional displays, branding elements and decorative applications.': 'विनाइल प्रिंटिंग का उपयोग कस्टम ग्राफिक्स, प्रमोशनल डिस्प्ले, ब्रांडिंग और सजावटी उपयोगों के लिए किया जाता है।',
  'Visiting cards help businesses and professionals share their contact information and create a consistent brand identity.': 'विज़िटिंग कार्ड व्यवसायों और पेशेवरों को संपर्क जानकारी साझा करने और एक समान ब्रांड पहचान बनाने में मदद करते हैं।',
  'Name plates can display names, designations, room details and business information in a customised format.': 'नेम प्लेट पर नाम, पद, कमरे का विवरण और व्यवसाय की जानकारी कस्टम डिज़ाइन में दिखाई जा सकती है।',
  'Laser cutting is used to create customised shapes, lettering and design elements according to the supplied requirements.': 'लेज़र कटिंग का उपयोग दी गई ज़रूरतों के अनुसार कस्टम आकार, लेटरिंग और डिज़ाइन एलिमेंट बनाने के लिए किया जाता है।',
  'CNC cutting helps create customised shapes, panels and design elements based on the required dimensions and design.': 'CNC कटिंग से ज़रूरी माप और डिज़ाइन के अनुसार कस्टम आकार, पैनल और डिज़ाइन एलिमेंट तैयार किए जा सकते हैं।',
  'Radium cutting is used to prepare customised reflective graphics, lettering and shapes for selected signage applications.': 'रेडियम कटिंग का उपयोग चुनिंदा साइनेज के लिए कस्टम रिफ्लेक्टिव ग्राफिक्स, लेटरिंग और आकार तैयार करने में होता है।',
  '2D and 3D digital boards provide customised display formats for business names, logos, promotional messages and signage.': '2D और 3D डिजिटल बोर्ड व्यवसाय के नाम, लोगो, प्रमोशनल संदेश और साइनेज के लिए कस्टम डिस्प्ले फॉर्मेट प्रदान करते हैं।',

}

export function translatePhrase(value: string, language: Language): string {
  if (language === 'en') return value
  const normalized = value.replace(/\s+/g, ' ').trim()
  const translated = translations[normalized]
  if (!translated) return value

  const leading = value.match(/^\s*/)?.[0] ?? ''
  const trailing = value.match(/\s*$/)?.[0] ?? ''
  return `${leading}${translated}${trailing}`
}

interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const attributeNames = ['placeholder', 'title', 'aria-label', 'alt'] as const

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en'
    try {
      const saved = window.localStorage.getItem('123signart-language')
      return saved === 'hi' ? 'hi' : 'en'
    } catch {
      return 'en'
    }
  })

  const originalText = useRef(new WeakMap<Text, string>())
  const lastText = useRef(new WeakMap<Text, string>())
  const originalAttributes = useRef(new WeakMap<Element, Map<string, string>>())
  const lastAttributes = useRef(new WeakMap<Element, Map<string, string>>())

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage)
  }

  useEffect(() => {
    try {
      window.localStorage.setItem('123signart-language', language)
    } catch {
      // Language switching still works for the current page if storage is blocked.
    }
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    const applyText = (node: Text) => {
      const current = node.nodeValue ?? ''
      let source = originalText.current.get(node)
      const last = lastText.current.get(node)

      // React can reuse a text node for new content. Treat a change that did not
      // come from this translator as the new source string.
      if (source === undefined || (last !== undefined && current !== last)) {
        source = current
        originalText.current.set(node, source)
      }

      const result = language === 'hi' ? translatePhrase(source, 'hi') : source
      lastText.current.set(node, result)
      if (current !== result) node.nodeValue = result
    }

    const applyAttributes = (element: Element) => {
      for (const name of attributeNames) {
        if (!element.hasAttribute(name)) continue

        const current = element.getAttribute(name) ?? ''
        let sourceMap = originalAttributes.current.get(element)
        let lastMap = lastAttributes.current.get(element)

        if (!sourceMap) {
          sourceMap = new Map<string, string>()
          originalAttributes.current.set(element, sourceMap)
        }
        if (!lastMap) {
          lastMap = new Map<string, string>()
          lastAttributes.current.set(element, lastMap)
        }

        let source = sourceMap.get(name)
        const last = lastMap.get(name)
        if (source === undefined || (last !== undefined && current !== last)) {
          source = current
          sourceMap.set(name, source)
        }

        const result = language === 'hi' ? translatePhrase(source, 'hi') : source
        lastMap.set(name, result)
        if (current !== result) element.setAttribute(name, result)
      }
    }

    const processNode = (root: Node) => {
      if (root.nodeType === Node.TEXT_NODE) {
        const parent = root.parentElement
        if (!parent || parent.closest('script, style, textarea, input, svg, noscript')) return
        applyText(root as Text)
        return
      }

      if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return
      const element = root.nodeType === Node.ELEMENT_NODE ? (root as Element) : null
      if (element) {
        if (element.matches('script, style, svg, noscript')) return
        applyAttributes(element)
        if (element.matches('textarea, input')) return
      }

      const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
      )

      let node: Node | null
      while ((node = walker.nextNode())) {
        if (node.nodeType === Node.TEXT_NODE) {
          const parent = node.parentElement
          if (!parent || parent.closest('script, style, textarea, input, svg, noscript')) continue
          applyText(node as Text)
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const childElement = node as Element
          if (childElement.matches('script, style, svg, noscript')) continue
          applyAttributes(childElement)
        }
      }
    }

    processNode(document.body)

    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === 'characterData' && record.target.nodeType === Node.TEXT_NODE) {
          processNode(record.target)
        }
        if (record.type === 'attributes' && record.target instanceof Element) {
          applyAttributes(record.target)
        }
        record.addedNodes.forEach(processNode)
      }
    })

    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...attributeNames],
    })

    return () => observer.disconnect()
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }
  return context
}
