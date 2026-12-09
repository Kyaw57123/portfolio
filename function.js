document.addEventListener('DOMContentLoaded', function() {

        // --- DATA STORE FOR PROJECTS ---
        const projectsData = [

            {
                title: 'work experience',
                image: 'work.png',
                description: 'My first role as a Junior Backend Developer, focusing on backend business logic, API and UI testing, database operations, and deployment/testing environments.',
                tags: ['Juinor Back-end', 'API testing'],
                category: ['work experience'],
                github: 'https://github.com/Kyaw57123/MealMate' 
            },

            {
                title: 'Android App',
                image: 'mealmate.png',
                description: 'This is my hands-on project experience developing an Android app called MealMate using native Java in Android Studio.',
                tags: ['native Java', 'My Special Skills'],
                category: ['My Special Skills','Final Year'],
                github: 'https://github.com/Kyaw57123/MealMate' 
            },
            {
                title: 'Java Project',
                image: 'java p.png',
                description: 'This is my first Java project, designed to manage student information efficiently.',
                tags: ['java', 'My Special Skills'],
                category: ['My Special Skills','First Year'],
                github: 'https://github.com/Kyaw57123/First-Java-program' 
            },
            {
                title: 'Networking with Cisco',
                image: 'network.png',
                description: 'This was my first university networking project, completed as part of my training as a Network Engineer at StarHub.',
                tags: ['Networking', 'My Special Skills',],
                category: ['My Special Skills','First Year'],
                github: 'https://github.com/Kyaw57123/Cisco-Packet-Tracer-project' 
                
            },

            {
                title: 'Oracle Database Project',
                image: 'oricle.png',
                description: 'I developed a database system for a shop using Oracle Database to efficiently manage and organize business data.',
                tags: ['Oracle', 'Final Year',],
                category: ['Final Year'],
                github: 'https://drive.google.com/drive/folders/1tB4Iq1ChalhijGT3F-yzIMtrF18JeOB_?usp=sharing' 
            },
            {
                title: 'AI Project 2',
                image: 'AI.png',
                description: 'This is my first AI project, developed in Python, which implements a small Human Activity Recognition system using smartphone sensor data.',
                tags: ['C++', 'Final Year', 'Wireshark'],
                category: ['Final Year'],
                github: 'https://drive.google.com/drive/folders/1K88D8s5d8QUFuo4zBH56K3e0PRK7YTN0?usp=sharing' 
            },
            {
                title: 'AI assistant Project',
                image: 'AI web.png ',
                description: 'This is a webpage developed using Flutter and Dart, with Firestore handling data management and security. AI frameworks are integrated to power the AI assistant featured on the site.',
                tags: ['Flutter and Dart', 'Final Year', 'Firestore'],
                category: ['First Year'],
                github: 'https://github.com/Kyaw57123/AI-Webpage' 
            },

            

            {
                title: 'Suit Shop Webpage',
                image: 'shop web.png',
                description: "This is a webpage for a men's suit shop, developed using HTML, CSS, and JavaScript to create a modern and responsive online shopping experience.",
                tags: ['HTML', 'CSS', 'JavaScript'],
                category: ['First Year'],
                github: 'https://github.com/Kyaw57123/Shop-webpage-?tab=readme-ov-file#shop-webpage-' 
            },
            
            
            
            {
                title: 'Java Second Project',
                image: 'sec java.png',
                description: 'Developed a Java application for a car dealership, allowing users to add car details and search by car number or price.',
                tags: ['Java', 'Second Year'],
                category: ['Second Year','My Special Skills'],
                github: 'https://github.com/Kyaw57123/Second-Java-Project' 
            },
        ];

        // --- REPEATING SCROLL ANIMATION OBSERVER ---
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                } else {
                    entry.target.classList.remove('is-visible');
                }
            });
        }, { 
            threshold: 0.1 
        });

        const observeElements = () => {
            document.querySelectorAll('.scroll-animate').forEach(el => {
                observer.observe(el);
            });
        };

        // --- DYNAMIC PROJECT RENDERING (FIXED TO INCLUDE GITHUB BUTTON LOGIC) ---
        const projectsGrid = document.getElementById('projects-grid');
        
        function displayProjects(projectList) {
            projectsGrid.innerHTML = ''; 
            projectList.forEach((project) => {
                const projectCard = document.createElement('div');
                // Added data-category-list for more robust filtering check
                projectCard.className = 'project-card bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 scroll-animate';
                projectCard.setAttribute('data-category-list', project.category.join(' ')); 
                
                const tagsHTML = project.tags.map(tag => 
                    `<span class="skill-tag text-xs font-semibold px-3 py-1 bg-slate-200 text-slate-800 rounded-full">${tag}</span>`
                ).join(' ');

                // START OF FIX: Dynamic Button Logic
                let buttonText;
                let buttonIconClass;
                let buttonColorClass = 'bg-slate-800 hover:bg-[#6F1C3A]'; // Default for GitHub

                if (project.github.includes('drive.google.com')) {
                    // Custom style for Google Drive link
                    buttonText = 'View Files on Google Drive';
                    buttonIconClass = 'bi-folder-fill'; 
                    buttonColorClass = 'bg-amber-600 hover:bg-amber-700'; // Amber/Google Drive color for distinction
                } else {
                    // Default style for GitHub link
                    buttonText = 'View Code on GitHub';
                    buttonIconClass = 'bi-github';
                }
                
                const projectButtonHTML = `
                    <a href="${project.github}" target="_blank" rel="noopener noreferrer" 
                       class="inline-flex items-center justify-center w-full mt-4 px-4 py-3 text-sm font-semibold text-white ${buttonColorClass} rounded-lg transition duration-300 transform hover:-translate-y-0.5">
                        <i class="bi ${buttonIconClass} text-xl mr-2"></i>
                        ${buttonText}
                    </a>
                `;
                // END OF FIX

                projectCard.innerHTML = `
                    <img src="${project.image}" alt="${project.title}" class="w-full h-48 object-cover border-b-4 border-[#8D234A]/80">
                    <div class="p-6">
                        <h3 class="text-2xl font-bold mb-2 text-[#8D234A]">${project.title}</h3>
                        <p class="text-sm text-slate-600 mb-4">${project.description}</p>
                        <div class="flex flex-wrap gap-2 mb-2">
                            ${tagsHTML}
                        </div>
                        ${projectButtonHTML} 
                    </div>
                `;
                projectsGrid.appendChild(projectCard);
            });
            observeElements();
        }

        // --- PROJECT FILTERING LOGIC ---
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const filter = e.target.getAttribute('data-filter');
                
                // Update button styling
                filterButtons.forEach(btn => {
                    btn.classList.remove('active-filter', 'bg-[#8D234A]', 'text-white');
                    btn.classList.add('bg-slate-200', 'text-slate-700', 'hover:bg-slate-300');
                });
                e.target.classList.add('active-filter', 'bg-[#8D234A]', 'text-white');
                e.target.classList.remove('bg-slate-200', 'text-slate-700', 'hover:bg-slate-300');
                
                const filteredProjects = (filter === 'All') 
                    ? projectsData 
                    : projectsData.filter(project => project.category.includes(filter));
                
                displayProjects(filteredProjects);
            });
        });

        // Initial setup
        displayProjects(projectsData);
        // Ensure only 'All' button has active styles on load
        filterButtons.forEach(btn => {
            if (btn.getAttribute('data-filter') === 'All') {
                btn.classList.add('active-filter', 'bg-[#8D234A]', 'text-white');
                btn.classList.remove('bg-slate-200', 'text-slate-700', 'hover:bg-slate-300');
            } else {
                btn.classList.add('bg-slate-200', 'text-slate-700', 'hover:bg-slate-300');
                btn.classList.remove('bg-[#8D234A]', 'text-white');
            }
        });

        // --- Mobile Menu Toggle ---
        const menuToggle = document.getElementById('menu-toggle');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('main-content');
        menuToggle.addEventListener('click', () => sidebar.classList.toggle('-translate-x-full'));
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 768) sidebar.classList.add('-translate-x-full');
            });
        });

        // --- Active Nav Link on Scroll ---
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        window.addEventListener('scroll', () => {
            let current = 'hero';
            sections.forEach(section => {
                if (window.scrollY >= section.offsetTop - 150) current = section.id;
            });
            navLinks.forEach(link => {
                link.classList.remove('active-link');
                if (link.href.includes(current)) link.classList.add('active-link');
            });
        });
        window.dispatchEvent(new Event('scroll'));

        // --- Contact Form Submission ---
        document.getElementById('contact-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const formMessage = document.getElementById('form-message');
            formMessage.textContent = 'Thank you! Your message has been sent.';
            this.reset();
            setTimeout(() => formMessage.textContent = '', 5000);
        });
        
        // --- Back to Top Button Logic ---
        const backToTopButton = document.getElementById('back-to-top');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) backToTopButton.classList.add('show');
            else backToTopButton.classList.remove('show');
        });
    });