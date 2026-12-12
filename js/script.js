// Portfolio projects - ordered to highlight the strongest robotics, firmware, and AI work.
const portfolioProjects = [
    ['Underground Drainage and Sewer Inspection Rover', 'Arduino rover with two pan-tilt cameras, a three-servo inspection arm, and live pipe-defect detection.', 'Underground-drainage-and-sewer-Health-Monitoring-Robot'],
    ['Vision-Guided Fruit Harvesting Robot', 'Mobile apple-harvesting prototype that combines camera-based detection, inverse kinematics, and real-time hardware control.', 'Vision-Guided-Mobile-Platform-with-Hybrid-Robotic-Workspace-for-Autonomous-Fruit-Harvesting'],
    ['6-DOF Robotic Arm', 'Custom robotic manipulator with forward and inverse kinematics, trajectory planning, and embedded control.', '6dof-arm'],
    ['Rocket Flight Controller PCB', 'Custom Raspberry Pi Pico flight-controller PCB for model rockets, avionics testing, and embedded control systems.', 'Rocket-Flight-Controller-RFC-PCB'],
    ['CHIMAERA A1 - 5DOF Robotic Arm', 'Custom 5-DOF arm using RAMPS stepper control, magnetic encoder feedback, and inverse kinematics.', 'CHIMAERA-A1-----Open-source-5-DOF-Robotic-arm'],
    ['Active Fin Stabilization Flight Controller', 'Real-time active-fin control system for model rocketry using onboard sensor data and embedded processing.', 'Flight-controller-for-Active-fin-stabilization-in-Rocketry'],
    ['Agricultural Automation Rover', 'Mobile agricultural rover equipped with a robotic arm for autonomous field assistance and farming automation tasks.', 'Rover-equipped-with-a-Robotic-Arm-for-Agricultural-Automation'],
    ['Bird Control Laser-Guided Turret', 'Laser-guided bird-control turret that combines real-time targeting with a motorized pan-and-tilt mechanism.', 'Bird-control-using-laser-guided-turret'],
    ['4-DOF Robotic Arm', 'Four-degree-of-freedom robotic arm designed for precise object handling, embedded control, and automation experiments.', '4-Degree-of-freedom-Robotic-arm'],
    ['Arduino GRBL CNC Plotter', 'Open-source CNC plotter with Arduino Uno, GRBL firmware, CNC Shield V3, and a Universal G-code Sender workflow.', 'Open-source-2-axis-cnc-plotter'],
    ['Custom Angular-Leg Quadruped', 'Open-source quadruped robot with custom CAD, PCB electronics, and Arduino walking firmware.', 'Custom-angular-leg-Quadruped-Robot'],
    ['Delta Robotic Arm', 'A 3D-printed 3-DOF delta robotic arm built entirely around revolute joints.', 'DELTA-robotic-Arm'],
    ['Linear-Rail PRRR Robotic Arm', 'Mouse-controlled teleoperation for a rail-mounted robotic arm, combining real-time inverse kinematics, Pygame, and Arduino motor control.', 'Linear-Rail-3DOF-Robotic-arm-PRRR-config-with-Teleoperation-System'],
    ['Hybrid ML + LLM Network Analyzer', 'Network-threat detection that combines supervised ML, anomaly detection, rule signatures, and LLM explanations.', 'Hybrid-ML-LLM-Network-Traffic-Analyzer'],
    ['ARIM Railway Inspection Robot', 'Autonomous rail-mounted inspection robot that detects defects using edge AI and marks damaged locations in real time.', 'Automatic-Railway-Track-Inspection-and-Monitoring-robot-ARIM'],
    ['Arduino & STM32 Quadcopter', '3D-printed quadcopter using Arduino, STM32, MPU6050, and BMP280 sensors for stable flight.', 'Arduino-and-STm32-based-Quadcopter'],
    ['HIGGS ML Detection Pipeline', 'Machine-learning pipeline for Higgs boson detection using 12+ classifiers, including XGBoost, LightGBM, CatBoost, neural networks, and SVM.', 'HIGGS-UCI-DATASET'],
    ['Bio-Inspired Rocket Steering', 'CAD, CFD, and flight-simulation work for a whale-flipper-inspired guided-rocket fin system.', 'Bio-Inspired-Fin-Controlled-Steering-in-Rocketry']
];

const projectReadmeDetails = {
    'Underground-drainage-and-sewer-Health-Monitoring-Robot': 'Built for SUSTAINIQ 2026. A Python dashboard combines live camera feeds with YOLO defect detection, relative depth from Depth Anything V2, simulated neuromorphic vision, and optical flow. The operator can steer the Arduino rover and position its three-servo arm while inspecting the pipe.',
    'Vision-Guided-Mobile-Platform-with-Hybrid-Robotic-Workspace-for-Autonomous-Fruit-Harvesting': 'A camera detects apples for a three-degree-of-freedom revolute-prismatic-revolute manipulator. The controller uses inverse kinematics to position the arm and supports manual operation alongside autonomous scanning and picking.',
    'Rocket-Flight-Controller-RFC-PCB': 'The board is designed around a Raspberry Pi Pico for experimental aerospace work, model rockets, avionics testing, and embedded-control prototyping. The project focuses on a compact custom PCB foundation for future real-time flight instrumentation and control loops.',
    'CHIMAERA-A1-----Open-source-5-DOF-Robotic-arm': 'CHIMAERA is a five-joint articulated manipulator for precision movement, automation experiments, and control-system learning. It combines a 360-degree base with stepper actuation, high-torque servo joints, magnetic encoder feedback, and inverse kinematics for accurate positioning.',
    'Flight-controller-for-Active-fin-stabilization-in-Rocketry': 'This active-fin-control system addresses the limitations of passive fins under crosswinds and trajectory disturbances. An STM32 flight controller processes onboard sensor data in real time and drives fin-mounted servos to support stable, controlled high-power flight.',
    'Bio-Inspired-Fin-Controlled-Steering-in-Rocketry': 'This aerospace project explores a whale-flipper-inspired fin for agile, low-power rocket steering. The repository brings together the mechanical concept, CAD models, CFD work, and OpenRocket flight simulations behind the guided-rocket design.',
    'Custom-angular-leg-Quadruped-Robot': 'A complete open-source quadruped platform that joins custom mechanical CAD, PCB electronics, and Arduino walking firmware. It is structured as a reproducible robotics build for experimenting with legged locomotion and embedded motor control.',
    'DELTA-robotic-Arm': 'The Delta arm is a compact 3D-printed, three-degree-of-freedom parallel robot built from revolute joints. The repository includes CAD, workspace and circuit material, firmware, and image documentation for the mechanical and embedded build.',
    'Linear-Rail-3DOF-Robotic-arm-PRRR-config-with-Teleoperation-System': 'A motorized linear rail carries a two-link arm with servo-driven shoulder, elbow, and wrist joints. Moving the mouse in the Python/Pygame interface selects an end-effector target; the inverse-kinematics solver translates it into rail and joint commands that can be sent to Arduino over serial.',
    'Hybrid-ML-LLM-Network-Traffic-Analyzer': 'The analyzer layers supervised machine learning, unsupervised anomaly detection, rule-based signatures, and LLM-generated explanations. Together, these stages detect, classify, and explain suspicious network traffic in real time rather than returning a bare prediction.',
    'Automatic-Railway-Track-Inspection-and-Monitoring-robot-ARIM': 'ARIM is an autonomous rail-mounted inspection robot that uses edge AI to detect track defects and mark damaged locations in real time. The project documents a practical monitoring system for cracks, misalignments, and surface wear, including image-based evidence.',
    'Arduino-and-STm32-based-Quadcopter': 'A 3D-printed quadcopter platform developed in both Arduino Uno and STM32 variants. The build uses MPU6050 and BMP280 sensors as part of its flight-stability hardware and is documented with mechanical and electronics imagery.',
    'HIGGS-UCI-DATASET': 'This is a large-scale Higgs boson detection pipeline built around 12+ classifiers, including gradient boosting, neural networks, SVMs, and hyperparameter optimisation. It compares multiple model families on Large Hadron Collider data rather than relying on a single baseline.',
    'Open-source-2-axis-cnc-plotter': 'The CNC plotter uses an Arduino Uno, GRBL, CNC Shield V3, stepper drivers, and NEMA17 motors for reliable two-axis G-code motion. Its documented workflow runs SVG-to-G-code plotting through Universal G-code Sender, connecting digital design to physical output.',
    'Bird-control-using-laser-guided-turret': 'A motorized laser-guided turret designed for non-lethal bird deterrence. The project combines a pan-and-tilt mechanism with guided aiming to direct the laser accurately across a protected area.',
    '4-Degree-of-freedom-Robotic-arm': 'A four-degree-of-freedom robotic arm built to explore articulated motion, coordinated joint control, and practical object manipulation. The project documents the mechanical build and its robotic control system.',
    'Rover-equipped-with-a-Robotic-Arm-for-Agricultural-Automation': 'An agricultural rover that integrates a robotic arm with mobile automation for field operations. The platform explores how navigation, manipulation, and embedded systems can work together to support modern farming workflows.'
};

const projectImages = {
    'Underground-drainage-and-sewer-Health-Monitoring-Robot': ['images/sewer-inspection/rover-prototype.webp', 'images/sewer-inspection/rover-cad.webp', 'images/sewer-inspection/pipe-inspection.webp'],
    'Vision-Guided-Mobile-Platform-with-Hybrid-Robotic-Workspace-for-Autonomous-Fruit-Harvesting': ['images/fruit-harvesting/apple-harvester.webp', 'images/fruit-harvesting/manipulator-cad.webp'],
    '6dof-arm': ['images/6dof-robotic-arm/Screenshot 2025-12-06 163011.png', 'images/6dof-robotic-arm/Screenshot 2025-12-04 160019.png'],
    'Rocket-Flight-Controller-RFC-PCB': ['images/rocket-flight-controller-pcb/Screenshot 2026-05-21 202211.png', 'images/rocket-flight-controller-pcb/Screenshot 2026-05-21 202656.png'],
    'CHIMAERA-A1-----Open-source-5-DOF-Robotic-arm': ['images/chimaera-5dof-robotic-arm/IMG_20250628_210058.jpg', 'images/chimaera-5dof-robotic-arm/RENDER1.PNG'],
    'Flight-controller-for-Active-fin-stabilization-in-Rocketry': ['images/active-fin-stabilization/IMG_20250222_185927.jpg', 'images/active-fin-stabilization/IMG_20250530_203337.jpg'],
    'Bio-Inspired-Fin-Controlled-Steering-in-Rocketry': ['images/bio-inspired-rocketry/Screenshot 2025-04-08 201104.png', 'images/bio-inspired-rocketry/Screenshot 2025-04-08 212336.png'],
    'Custom-angular-leg-Quadruped-Robot': ['images/quadruped-robot/520874258-7f52d29a-0045-461e-b233-68f5ef354ffb.png', 'images/quadruped-robot/Screenshot 2025-11-28 114347.png'],
    'DELTA-robotic-Arm': ['images/delta-robotic-arm/IMG_20251102_135505.jpg', 'images/delta-robotic-arm/Screenshot 2025-10-09 142118.png'],
    'Linear-Rail-3DOF-Robotic-arm-PRRR-config-with-Teleoperation-System': ['images/prrr-robotic-arm/Screenshot 2026-05-15 230902.png', 'images/prrr-robotic-arm/WhatsApp Image 2026-05-15 at 22.38.59.jpeg'],
    'Hybrid-ML-LLM-Network-Traffic-Analyzer': ['images/network-traffic-analyzer/img2.png', 'images/network-traffic-analyzer/img4.png'],
    'Automatic-Railway-Track-Inspection-and-Monitoring-robot-ARIM': ['images/railway-inspection-robot/Screenshot 2026-03-18 160404.png', 'images/railway-inspection-robot/WhatsApp Image 2026-03-18 at 16.04.42.jpeg'],
    'Arduino-and-STm32-based-Quadcopter': ['images/stm32-quadcopter/IMG_20250325_172036.jpg', 'images/stm32-quadcopter/IMG_20250405_151326.jpg'],
    'HIGGS-UCI-DATASET': ['images/higgs-ml-pipeline/images (1).jpg'],
    'Open-source-2-axis-cnc-plotter': ['images/cnc-plotter/Screenshot 2026-02-21 124727.png', 'images/cnc-plotter/WhatsApp Image 2026-02-21 at 12.46.49.jpeg'],
    'Bird-control-using-laser-guided-turret': ['images/bird control/WhatsApp Image 2026-06-13 at 12.02.29 (1).jpeg', 'images/bird control/WhatsApp Image 2026-04-29 at 12.04.01.jpeg'],
    '4-Degree-of-freedom-Robotic-arm': ['images/4dof robotic arm/IMG_20241207_125614.jpg', 'images/4dof robotic arm/IMG_20241129_195953.jpg'],
    'Rover-equipped-with-a-Robotic-Arm-for-Agricultural-Automation': ['images/agribot/IMG_20250316_211211.jpg', 'images/agribot/IMG_20250326_075737.jpg']
};

const alternateThumbnails = new Set([
    'Linear-Rail-3DOF-Robotic-arm-PRRR-config-with-Teleoperation-System',
    'Hybrid-ML-LLM-Network-Traffic-Analyzer',
    'Custom-angular-leg-Quadruped-Robot',
    'Automatic-Railway-Track-Inspection-and-Monitoring-robot-ARIM'
]);


const projectsGrid = document.querySelector('.projects-grid');

if (projectsGrid) {
    projectsGrid.innerHTML = portfolioProjects.map(([title, description, repository], index) => {
        const thumbnail = projectImages[repository][alternateThumbnails.has(repository) ? 1 : 0];
        return `
            <button class="project-card" type="button" data-project-index="${index}" aria-haspopup="dialog">
                <div class="project-image">
                    <img src="${encodeURI(thumbnail)}" alt="" loading="lazy" decoding="async">
                </div>
                <div class="project-info">
                    <h3>${title}</h3>
                    <p>${description}</p>
                    <span class="project-link">View project <span aria-hidden="true">↗</span></span>
                </div>
            </button>`;
    }).join('');

    const projectDialog = document.createElement('dialog');
    projectDialog.className = 'project-dialog';
    projectDialog.setAttribute('aria-labelledby', 'project-dialog-title');
    projectDialog.innerHTML = `
        <div class="dialog-bar">
            <h2 id="project-dialog-title"></h2>
            <button class="dialog-close" type="button" aria-label="Close project details" autofocus>×</button>
        </div>
        <div class="project-dialog-gallery"></div>
        <div class="project-dialog-content">
            <p></p>
            <a class="btn btn-primary" target="_blank" rel="noopener noreferrer"><span></span> <span aria-hidden="true">↗</span></a>
        </div>`;
    document.body.append(projectDialog);

    function openProject(index) {
        const [title, description, repository] = portfolioProjects[index];
        projectDialog.querySelector('h2').textContent = title;
        projectDialog.querySelector('p').textContent = projectReadmeDetails[repository] || description;
        const readme = projectDialog.querySelector('.btn');
        const hasReadme = repository !== '6dof-arm';
        readme.href = hasReadme ? `https://github.com/Prathviraj-mv/${repository}` : 'https://github.com/Prathviraj-mv';
        readme.querySelector('span').textContent = hasReadme ? 'Read the README' : 'View GitHub profile';

        const images = projectImages[repository].map((source, imageIndex) => {
            const image = new Image();
            image.src = encodeURI(source);
            image.alt = `${title}, view ${imageIndex + 1}`;
            return image;
        });
        projectDialog.querySelector('.project-dialog-gallery').replaceChildren(...images);
        projectDialog.showModal();
    }

    projectsGrid.addEventListener('click', (event) => {
        const card = event.target.closest('[data-project-index]');
        if (card) openProject(Number(card.dataset.projectIndex));
    });

    document.querySelectorAll('[data-project-link]').forEach((link) => {
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            const index = portfolioProjects.findIndex(([, , repo]) => repo === link.dataset.projectLink);
            if (index < 0) return;
            event.preventDefault();
            openProject(index);
        });
    });

    projectDialog.querySelector('.dialog-close').addEventListener('click', () => projectDialog.close());
    projectDialog.addEventListener('click', (event) => {
        if (event.target === projectDialog) projectDialog.close();
    });
}

document.querySelectorAll('[data-gallery]').forEach((gallery) => {
    const tiles = [...gallery.querySelectorAll('.gallery-tile')];
    const filters = [...gallery.querySelectorAll('[data-filter]')];
    const count = gallery.querySelector('.gallery-count');

    function updateCount() {
        if (!count) return;
        const shown = tiles.filter((tile) => !tile.hidden).length;
        const total = shown === tiles.length ? '' : ` of ${tiles.length}`;
        count.textContent = `${shown}${total} ${shown === 1 && !total ? 'image' : 'images'}`;
    }

    filters.forEach((filter) => {
        filter.addEventListener('click', () => {
            filters.forEach((button) => button.setAttribute('aria-pressed', String(button === filter)));
            tiles.forEach((tile) => {
                tile.hidden = filter.dataset.filter !== 'All' && filter.dataset.filter !== tile.dataset.category;
            });
            updateCount();
        });
    });

    updateCount();
    const toolbar = gallery.querySelector('.gallery-toolbar');
    if (toolbar) toolbar.hidden = false;

    const lightbox = document.createElement('dialog');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('aria-labelledby', 'lightbox-title');
    lightbox.innerHTML = `
        <div class="dialog-bar">
            <h2 id="lightbox-title"></h2>
            <button class="dialog-close" type="button" aria-label="Close image preview" autofocus>×</button>
        </div>
        <figure>
            <img alt="">
            <figcaption>
                <span aria-live="polite"></span>
                <div class="lightbox-nav">
                    <button type="button" data-step="-1" aria-label="Previous image">←</button>
                    <button type="button" data-step="1" aria-label="Next image">→</button>
                </div>
            </figcaption>
        </figure>`;
    document.body.append(lightbox);

    const heading = lightbox.querySelector('h2');
    const image = lightbox.querySelector('img');
    const caption = lightbox.querySelector('figcaption span');
    const navigation = [...lightbox.querySelectorAll('[data-step]')];
    let visibleTiles = [];
    let currentIndex = 0;

    function showImage(index) {
        currentIndex = index;
        const tile = visibleTiles[index];
        const title = tile.querySelector('figcaption h3, figcaption h4');
        heading.textContent = title?.textContent || 'Build photo';
        heading.hidden = !title;
        image.alt = tile.querySelector('img').alt;
        image.src = tile.querySelector('a').href;
        const category = tile.dataset.category;
        caption.textContent = `${index + 1} / ${visibleTiles.length}${category ? ` · ${category}` : ''}`;
    }

    function step(direction) {
        const next = (currentIndex + direction + visibleTiles.length) % visibleTiles.length;
        showImage(next);
    }

    gallery.addEventListener('click', (event) => {
        const link = event.target.closest('.gallery-image');
        if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

        event.preventDefault();
        visibleTiles = tiles.filter((tile) => !tile.hidden);
        showImage(visibleTiles.indexOf(link.closest('.gallery-tile')));
        navigation.forEach((button) => {
            button.disabled = visibleTiles.length < 2;
        });
        lightbox.showModal();
    });

    navigation.forEach((button) => {
        button.addEventListener('click', () => step(Number(button.dataset.step)));
    });

    lightbox.querySelector('.dialog-close').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            step(event.key === 'ArrowLeft' ? -1 : 1);
        }
    });
});
