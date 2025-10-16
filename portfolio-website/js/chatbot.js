// Chatbot functionality with resume awareness
class Chatbot {
    constructor() {
        this.chatbotToggle = document.getElementById('chatbotToggle');
        this.chatbotWindow = document.getElementById('chatbotWindow');
        this.closeChatbot = document.getElementById('closeChatbot');
        this.sendMessage = document.getElementById('sendMessage');
        this.chatbotInput = document.getElementById('chatbotInput');
        this.chatbotMessages = document.getElementById('chatbotMessages');
        
        // Resume Data - Using your provided information
        this.resumeData = {
            education: [
                {
                    school: "Kean University",
                    location: "Union, New Jersey",
                    degree: "Information Technology",
                    period: "September 2023 - June 2027"
                },
                {
                    school: "Hillside High School",
                    location: "Hillside, New Jersey", 
                    period: "September 2021 - June 2023"
                },
                {
                    school: "Hudson Catholic",
                    location: "Jersey City, New Jersey",
                    period: "September 2019 - June 2021"
                }
            ],
            skills: [
                "JavaScript", "Python", "HTML", "CSS", "MySQL"
            ],
            experience: [
                {
                    position: "Assistant Coach for Junior Basketball",
                    company: "Hillside High School Gym",
                    period: "July 2022 - August 2022",
                    description: "Worked with children from grades pre-kindergarten to 8th grade to train them for the upcoming basketball season."
                }
            ],
            projects: [
                {
                    name: "Blood Drive - Civic Engagement",
                    organization: "New York Blood Center",
                    description: "Donated Blood to the New York Blood Center to be used for individuals who require blood transfusions in the future."
                }
            ],
            awards: [
                "Dean's List"
            ],
            languages: [
                "English"
            ]
        };

        this.init();
    }

    init() {
        // Event listeners
        this.chatbotToggle.addEventListener('click', () => this.openChatbot());
        this.closeChatbot.addEventListener('click', () => this.closeChatbotWindow());
        this.sendMessage.addEventListener('click', () => this.handleUserMessage());
        this.chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleUserMessage();
        });

        // Add welcome message
        this.addMessage("Hello! I'm your Persona assistant. I can answer questions about Xavier Lovelace's education, skills, experience, and projects. How can I help you today?", false);
    }

    openChatbot() {
        this.chatbotWindow.style.display = 'flex';
        this.chatbotInput.focus();
    }

    closeChatbotWindow() {
        this.chatbotWindow.style.display = 'none';
    }

    handleUserMessage() {
        const message = this.chatbotInput.value.trim();
        if (message) {
            this.addMessage(message, true);
            this.chatbotInput.value = '';
            
            // Simulate bot thinking
            setTimeout(() => {
                const response = this.getResumeResponse(message);
                this.addMessage(response, false);
            }, 1000);
        }
    }

    addMessage(text, isUser) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(isUser ? 'user-message' : 'bot-message');
        messageDiv.textContent = text;
        this.chatbotMessages.appendChild(messageDiv);
        this.chatbotMessages.scrollTop = this.chatbotMessages.scrollHeight;
    }

    getResumeResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Check if message is about Xavier Lovelace
        const isAboutXavier = lowerMessage.includes('xavier') || 
                             lowerMessage.includes('lovelace') || 
                             lowerMessage.includes('your') ||
                             lowerMessage.includes('you ') ||
                             lowerMessage.includes('his') ||
                             lowerMessage.includes('he ');
        
        // Check if message contains other names (common names to ignore)
        const otherNames = [
            'michael', 'john', 'david', 'mary', 'sarah', 'james', 'jennifer', 'robert',
            'professor', 'teacher', 'doctor', 'dr.', 'mr.', 'ms.', 'mrs.',
            'smith', 'johnson', 'williams', 'brown', 'jones'
        ];
        
        const hasOtherName = otherNames.some(name => lowerMessage.includes(name));
        
        // If message contains other names but not Xavier's name
        if (hasOtherName && !isAboutXavier) {
            return "I'm sorry, I don't have information about that person. I can only answer questions about Xavier Lovelace's background and experience.";
        }
        
        // If not about Xavier and no resume keywords, give generic response
        if (!isAboutXavier) {
            return "I'm here to answer questions about Xavier Lovelace's background, education, skills, and experience. Please ask about Xavier specifically!";
        }
        
        // Education-related questions
        if (lowerMessage.includes('education') || lowerMessage.includes('school') || 
            lowerMessage.includes('degree') || lowerMessage.includes('study') || 
            lowerMessage.includes('university') || lowerMessage.includes('college') ||
            lowerMessage.includes('kean')) {
            return this.getEducationResponse();
        }
        
        // Skills-related questions
        if (lowerMessage.includes('skill') || lowerMessage.includes('programming') || 
            lowerMessage.includes('language') || lowerMessage.includes('technical') || 
            lowerMessage.includes('code') || lowerMessage.includes('html') || 
            lowerMessage.includes('css') || lowerMessage.includes('javascript') || 
            lowerMessage.includes('python') || lowerMessage.includes('mysql')) {
            return this.getSkillsResponse();
        }
        
        // Experience-related questions
        if (lowerMessage.includes('experience') || lowerMessage.includes('work') || 
            lowerMessage.includes('job') || lowerMessage.includes('coach') || 
            lowerMessage.includes('basketball') || lowerMessage.includes('hillside')) {
            return this.getExperienceResponse();
        }
        
        // Projects-related questions
        if (lowerMessage.includes('project') || lowerMessage.includes('blood') || 
            lowerMessage.includes('drive') || lowerMessage.includes('civic') || 
            lowerMessage.includes('volunteer')) {
            return this.getProjectsResponse();
        }
        
        // Awards-related questions
        if (lowerMessage.includes('award') || lowerMessage.includes('dean') || 
            lowerMessage.includes('list') || lowerMessage.includes('achievement')) {
            return this.getAwardsResponse();
        }
        
        // General resume questions about Xavier
        if (lowerMessage.includes('resume') || lowerMessage.includes('background') || 
            lowerMessage.includes('qualification') || lowerMessage.includes('hire') || 
            lowerMessage.includes('employ') || isAboutXavier) {
            return "I'm currently studying Information Technology at Kean University with skills in JavaScript, Python, HTML, CSS, and MySQL. I also have experience as a basketball coach and participated in civic engagement projects. Would you like to know more about my education, skills, or experience?";
        }
        
        // Persona 4 theme
        if (lowerMessage.includes('persona')) {
            return "The Persona 4 Golden aesthetic gives this portfolio its unique yellow and dark theme. It's one of my favorite games and inspires my design approach!";
        }
        
        // Fallback generic response
        return "I'm here to help with questions about Xavier Lovelace's resume and background. Try asking about his education, skills, or experience!";
    }

    getEducationResponse() {
        const education = this.resumeData.education[0]; // Current education
        return `Xavier is currently pursuing a degree in ${education.degree} at ${education.school} in ${education.location} (${education.period}). He previously attended Hillside High School and Hudson Catholic. He's also achieved Dean's List honors.`;
    }

    getSkillsResponse() {
        const skills = this.resumeData.skills.join(', ');
        return `Xavier's technical skills include: ${skills}. He's proficient in web development technologies and has experience with both front-end and database programming. He's particularly interested in AI and machine learning technologies.`;
    }

    getExperienceResponse() {
        const exp = this.resumeData.experience[0];
        return `Xavier worked as an ${exp.position} at ${exp.company} (${exp.period}). ${exp.description} This experience helped him develop leadership and communication skills while working with diverse age groups.`;
    }

    getProjectsResponse() {
        const project = this.resumeData.projects[0];
        return `Xavier participated in a ${project.name} with the ${project.organization}. ${project.description} This civic engagement project allowed him to contribute to his community and help others in need.`;
    }

    getAwardsResponse() {
        return `Xavier has been recognized on the Dean's List for academic excellence during his studies at Kean University. This achievement reflects his dedication to learning and strong academic performance.`;
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Chatbot();
});