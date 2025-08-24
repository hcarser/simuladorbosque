  document.addEventListener('DOMContentLoaded', () => {
            // --- TRADUCCIONES Y DATOS ---
            const TRANSLATIONS = {
                "en-US": {
                    "forestExplorerControlsTitle": "Forest Explorer Controls",
                    "moveControls": "<strong>Move:</strong> W/S/A/D or Arrows",
                    "sprintControls": "<strong>Sprint:</strong> Spacebar",
                    "lookControls": "<strong>Look:</strong> Click & Drag",
                    "interactControls": "<strong>Interact:</strong> E Key",
                    "animalCardTitle": "Animal Information",
                    "closeCard": "Close (ESC)",
                    "commonName": "Common Name:",
                    "scientificName": "Scientific Name:",
                    "family": "Family:",
                    "habitat": "Habitat:",
                    "diet": "Diet:",
                    "conservation": "Conservation:",
                    "funFact": "Fun Fact:",
                    "pressE": "Press E to Learn More",
                    "missionTitle": "Mission: Discover Animals",
                    "completionMessage": "Congratulations! You have found all the animals for this mission!",
                    "newMission": "Start New Mission"
                },
                "es-ES": {
                    "forestExplorerControlsTitle": "Controles del Explorador",
                    "moveControls": "<strong>Mover:</strong> W/S/A/D o Flechas",
                    "sprintControls": "<strong>Correr:</strong> Espacio",
                    "lookControls": "<strong>Mirar:</strong> Clic y Arrastrar",
                    "interactControls": "<strong>Interactuar:</strong> Tecla E",
                    "animalCardTitle": "Información del Animal",
                    "closeCard": "Cerrar (ESC)",
                    "commonName": "Nombre Común:",
                    "scientificName": "Nombre Científico:",
                    "family": "Familia:",
                    "habitat": "Hábitat:",
                    "diet": "Dieta:",
                    "conservation": "Conservación:",
                    "funFact": "Dato Curioso:",
                    "pressE": "Presiona E para Aprender Más",
                    "missionTitle": "Misión: Descubrir Animales",
                    "completionMessage": "¡Felicidades! Has encontrado todos los animales de esta misión.",
                    "newMission": "Comenzar Nueva Misión"
                }
            };
            const ANIMALS_DATA = {
                deer: { commonName: 'Ciervo de Cola Blanca', scientificName: 'Odocoileus virginianus', family: 'Cervidae', habitat: 'Bosques templados', diet: 'Herbívoro', conservation: 'Preocupación Menor', funFact: 'Pueden saltar hasta 3 metros de altura.' },
                rabbit: { commonName: 'Conejo de Monte', scientificName: 'Sylvilagus floridanus', family: 'Leporidae', habitat: 'Campos y matorrales', diet: 'Herbívoro', conservation: 'Preocupación Menor', funFact: 'Sus grandes orejas les ayudan a regular su temperatura.' },
                fox: { commonName: 'Zorro Rojo', scientificName: 'Vulpes vulpes', family: 'Canidae', habitat: 'Bosques y praderas', diet: 'Omnívoro', conservation: 'Preocupación Menor', funFact: 'Usan su cola como una manta para abrigarse.' },
                squirrel: { commonName: 'Ardilla Gris', scientificName: 'Sciurus carolinensis', family: 'Sciuridae', habitat: 'Bosques de hoja caduca', diet: 'Omnívoro', conservation: 'Preocupación Menor', funFact: 'Pueden recordar la ubicación de miles de nueces.' },
                bird: { commonName: 'Cardenal Norteño', scientificName: 'Cardinalis cardinalis', family: 'Cardinalidae', habitat: 'Jardines y matorrales', diet: 'Omnívoro', conservation: 'Preocupación Menor', funFact: 'Tanto el macho como la hembra cantan.' },
                bear: { commonName: 'Oso Negro', scientificName: 'Ursus americanus', family: 'Ursidae', habitat: 'Bosques densos', diet: 'Omnívoro', conservation: 'Preocupación Menor', funFact: 'Son excelentes trepadores de árboles.' },
                wolf: { commonName: 'Lobo Gris', scientificName: 'Canis lupus', family: 'Canidae', habitat: 'Bosques y tundras', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Se comunican a través de aullidos complejos.' },
                raccoon: { commonName: 'Mapache', scientificName: 'Procyon lotor', family: 'Procyonidae', habitat: 'Cerca de ríos y lagos', diet: 'Omnívoro', conservation: 'Preocupación Menor', funFact: 'Tienen un sentido del tacto muy desarrollado en sus patas.' },
                porcupine: { commonName: 'Puercoespín', scientificName: 'Erethizon dorsatum', family: 'Erethizontidae', habitat: 'Bosques mixtos', diet: 'Herbívoro', conservation: 'Preocupación Menor', funFact: 'No pueden lanzar sus púas, pero se desprenden fácilmente.' },
                skunk: { commonName: 'Mofeta Rayada', scientificName: 'Mephitis mephitis', family: 'Mephitidae', habitat: 'Áreas boscosas y abiertas', diet: 'Omnívoro', conservation: 'Preocupación Menor', funFact: 'Pueden rociar su líquido defensivo hasta 3 metros.' },
                moose: { commonName: 'Alce', scientificName: 'Alces alces', family: 'Cervidae', habitat: 'Bosques boreales', diet: 'Herbívoro', conservation: 'Preocupación Menor', funFact: 'Sus astas pueden crecer hasta 1.8 metros de ancho.' },
                bobcat: { commonName: 'Lince Rojo', scientificName: 'Lynx rufus', family: 'Felidae', habitat: 'Bosques y matorrales', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Son cazadores sigilosos y principalmente nocturnos.' },
                owl: { commonName: 'Búho Cornudo', scientificName: 'Bubo virginianus', family: 'Strigidae', habitat: 'Bosques y acantilados', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Pueden girar su cabeza hasta 270 grados.' },
                hawk: { commonName: 'Halcón de Cola Roja', scientificName: 'Buteo jamaicensis', family: 'Accipitridae', habitat: 'Campos abiertos y bosques', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Tienen una visión hasta 8 veces más nítida que la humana.' },
                beaver: { commonName: 'Castor', scientificName: 'Castor canadensis', family: 'Castoridae', habitat: 'Ríos y arroyos', diet: 'Herbívoro', conservation: 'Preocupación Menor', funFact: 'Construyen diques para crear estanques seguros.' },
                otter: { commonName: 'Nutria de Río', scientificName: 'Lontra canadensis', family: 'Mustelidae', habitat: 'Ríos y costas', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Son animales muy juguetones y sociales.' },
                bat: { commonName: 'Murciélago Marrón', scientificName: 'Myotis lucifugus', family: 'Vespertilionidae', habitat: 'Cuevas y áticos', diet: 'Insectívoro', conservation: 'En Peligro', funFact: 'Un solo murciélago puede comer hasta 1,000 insectos en una hora.' },
                salamander: { commonName: 'Salamandra Moteada', scientificName: 'Ambystoma maculatum', family: 'Ambystomatidae', habitat: 'Suelos de bosques húmedos', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Pasan la mayor parte de su vida bajo tierra.' },
                frog: { commonName: 'Rana de Bosque', scientificName: 'Lithobates sylvaticus', family: 'Ranidae', habitat: 'Bosques húmedos', diet: 'Insectívoro', conservation: 'Preocupación Menor', funFact: 'Pueden sobrevivir congelándose durante el invierno.' },
                snake: { commonName: 'Serpiente de Jarretera', scientificName: 'Thamnophis sirtalis', family: 'Colubridae', habitat: 'Cerca de cuerpos de agua', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Son inofensivas para los humanos y muy comunes.' },
                turtle: { commonName: 'Tortuga de Caja', scientificName: 'Terrapene carolina', family: 'Emydidae', habitat: 'Bosques y praderas', diet: 'Omnívoro', conservation: 'Vulnerable', funFact: 'Pueden cerrar completamente su caparazón gracias a una bisagra.' },
                butterfly: { commonName: 'Mariposa Monarca', scientificName: 'Danaus plexippus', family: 'Nymphalidae', habitat: 'Campos y jardines', diet: 'Herbívoro (néctar)', conservation: 'En Peligro', funFact: 'Realizan una migración masiva de miles de kilómetros.' },
                dragonfly: { commonName: 'Libélula', scientificName: 'Anisoptera', family: 'Odonata', habitat: 'Cerca de agua dulce', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Son depredadores aéreos increíblemente ágiles.' },
                opossum: { commonName: 'Zarigüeya', scientificName: 'Didelphis virginiana', family: 'Didelphidae', habitat: 'Bosques y áreas urbanas', diet: 'Omnívoro', conservation: 'Preocupación Menor', funFact: 'Fingen estar muertas como un mecanismo de defensa.' },
                woodpecker: { commonName: 'Pájaro Carpintero', scientificName: 'Picidae', family: 'Picidae', habitat: 'Bosques con árboles viejos', diet: 'Insectívoro', conservation: 'Preocupación Menor', funFact: 'Tienen cráneos reforzados para soportar el picoteo constante.' },
                coyote: { commonName: 'Coyote', scientificName: 'Canis latrans', family: 'Canidae', habitat: 'Praderas y desiertos', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Son conocidos por su aullido distintivo al atardecer y al amanecer.' },
                cougar: { commonName: 'Puma', scientificName: 'Puma concolor', family: 'Felidae', habitat: 'Montañas y bosques', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Son el segundo felino más grande de América.' },
                badger: { commonName: 'Tejón Americano', scientificName: 'Taxidea taxus', family: 'Mustelidae', habitat: 'Praderas abiertas', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Son excavadores poderosos que crean complejas madrigueras.' },
                weasel: { commonName: 'Comadreja', scientificName: 'Mustela nivalis', family: 'Mustelidae', habitat: 'Campos y bosques', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Su cuerpo delgado les permite cazar en las madrigueras de sus presas.' },
                lynx: { commonName: 'Lince Canadiense', scientificName: 'Lynx canadensis', family: 'Felidae', habitat: 'Bosques boreales', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Tienen patas grandes y peludas que actúan como raquetas de nieve.' },
                groundhog: { commonName: 'Marmota', scientificName: 'Marmota monax', family: 'Sciuridae', habitat: 'Bordes de bosques', diet: 'Herbívoro', conservation: 'Preocupación Menor', funFact: 'Son famosas por "predecir" la llegada de la primavera.' },
                mole: { commonName: 'Topo', scientificName: 'Scalopus aquaticus', family: 'Talpidae', habitat: 'Suelos húmedos', diet: 'Insectívoro', conservation: 'Preocupación Menor', funFact: 'Pueden cavar túneles a una velocidad de 4 metros por hora.' },
                vulture: { commonName: 'Buitre', scientificName: 'Cathartes aura', family: 'Cathartidae', habitat: 'Cielos abiertos', diet: 'Carroñero', conservation: 'Preocupación Menor', funFact: 'Tienen un sentido del olfato excepcionalmente agudo para encontrar carroña.' },
                crow: { commonName: 'Cuervo Americano', scientificName: 'Corvus brachyrhynchos', family: 'Corvidae', habitat: 'Muy adaptable', diet: 'Omnívoro', conservation: 'Preocupación Menor', funFact: 'Son aves extremadamente inteligentes, capaces de resolver problemas.' },
                bluejay: { commonName: 'Arrendajo Azul', scientificName: 'Cyanocitta cristata', family: 'Corvidae', habitat: 'Bosques de robles', diet: 'Omnívoro', conservation: 'Preocupación Menor', funFact: 'Son conocidos por imitar los llamados de los halcones.' },
                hummingbird: { commonName: 'Colibrí', scientificName: 'Archilochus colubris', family: 'Trochilidae', habitat: 'Jardines floridos', diet: 'Nectarívoro', conservation: 'Preocupación Menor', funFact: 'Pueden batir sus alas hasta 80 veces por segundo.' },
                turkey: { commonName: 'Pavo Salvaje', scientificName: 'Meleagris gallopavo', family: 'Phasianidae', habitat: 'Bosques abiertos', diet: 'Omnívoro', conservation: 'Preocupación Menor', funFact: 'Los machos tienen una barba de plumas que crece en su pecho.' },
                elk: { commonName: 'Uapití', scientificName: 'Cervus canadensis', family: 'Cervidae', habitat: 'Bosques montañosos', diet: 'Herbívoro', conservation: 'Preocupación Menor', funFact: 'Los machos emiten un fuerte bramido para atraer a las hembras.' },
                bison: { commonName: 'Bisonte de Bosque', scientificName: 'Bison bison athabascae', family: 'Bovidae', habitat: 'Bosques boreales', diet: 'Herbívoro', conservation: 'Casi Amenazado', funFact: 'Son los mamíferos terrestres más grandes de América del Norte.' },
                pronghorn: { commonName: 'Berrendo', scientificName: 'Antilocapra americana', family: 'Antilocapridae', habitat: 'Praderas', diet: 'Herbívoro', conservation: 'Preocupación Menor', funFact: 'Es el mamífero más rápido de América, alcanzando 88 km/h.' },
                shrew: { commonName: 'Musaraña', scientificName: 'Sorex cinereus', family: 'Soricidae', habitat: 'Suelo del bosque', diet: 'Insectívoro', conservation: 'Preocupación Menor', funFact: 'Tienen un metabolismo tan rápido que deben comer constantemente.' },
                armadillo: { commonName: 'Armadillo', scientificName: 'Dasypus novemcinctus', family: 'Dasypodidae', habitat: 'Pastizales y bosques', diet: 'Insectívoro', conservation: 'Preocupación Menor', funFact: 'Cuando se asustan, pueden saltar verticalmente en el aire.' },
                crane: { commonName: 'Grulla', scientificName: 'Grus canadensis', family: 'Gruidae', habitat: 'Humedales', diet: 'Omnívoro', conservation: 'Preocupación Menor', funFact: 'Realizan elaboradas danzas de cortejo.' },
                heron: { commonName: 'Garza Azulada', scientificName: 'Ardea herodias', family: 'Ardeidae', habitat: 'Orillas de agua', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Cazan permaneciendo inmóviles antes de lanzar un ataque veloz.' },
                kingfisher: { commonName: 'Martín Pescador', scientificName: 'Megaceryle alcyon', family: 'Alcedinidae', habitat: 'Cerca de aguas claras', diet: 'Piscívoro', conservation: 'Preocupación Menor', funFact: 'Se zambullen de cabeza en el agua para atrapar peces.' },
                beetle: { commonName: 'Escarabajo', scientificName: 'Coleoptera', family: 'Varios', habitat: 'Casi en todas partes', diet: 'Variable', conservation: 'Variable', funFact: 'Representan casi el 40% de todos los insectos conocidos.' },
                mantis: { commonName: 'Mantis Religiosa', scientificName: 'Mantodea', family: 'Varios', habitat: 'Jardines y campos', diet: 'Carnívoro', conservation: 'Preocupación Menor', funFact: 'Pueden girar su cabeza 180 grados para observar su entorno.' },
                firefly: { commonName: 'Luciérnaga', scientificName: 'Lampyridae', family: 'Lampyridae', habitat: 'Campos húmedos', diet: 'Variable', conservation: 'Preocupación Menor', funFact: 'Producen luz fría (bioluminiscencia) para atraer parejas.' }
            };

            // --- VARIABLES GLOBALES ---
            let scene, camera, renderer, clock, animals = [];
            let keysPressed = {};
            let isMouseDown = false, mouseX = 0;
            let eKeyPressed = false;
            let nearbyAnimal = null, selectedAnimal = null;
            let missionAnimals = [], foundAnimals = new Set();

            const locale = navigator.language.startsWith('es') ? 'es-ES' : 'en-US';
            const t = (key) => TRANSLATIONS[locale]?.[key] || TRANSLATIONS['en-US'][key] || key;

            // --- REFERENCIAS AL DOM ---
            const container = document.getElementById('container');
            const missionListEl = document.getElementById('mission-list');
            const missionTitleEl = document.getElementById('mission-title');
            const nearbyAnimalInfoEl = document.getElementById('nearby-animal-info');
            const animalCardEl = document.getElementById('animal-card');
            const missionCompleteEl = document.getElementById('mission-complete');

            // --- FUNCIONES DE LA INTERFAZ (UI) ---
            function updateUIText() {
                document.getElementById('controls-title').innerHTML = t('forestExplorerControlsTitle');
                document.getElementById('move-controls').innerHTML = t('moveControls');
                document.getElementById('sprint-controls').innerHTML = t('sprintControls');
                document.getElementById('look-controls').innerHTML = t('lookControls');
                document.getElementById('interact-controls').innerHTML = t('interactControls');
                document.getElementById('mission-complete-title').innerHTML = t('completionMessage').split('!')[0] + '!';
                document.getElementById('completion-message').innerHTML = t('completionMessage').split('!')[1];
                document.getElementById('new-mission-button').innerHTML = t('newMission');
                document.getElementById('animal-card-title').innerHTML = t('animalCardTitle');
                document.getElementById('close-card-button-footer').innerHTML = t('closeCard');
                document.getElementById('press-e-message').innerHTML = t('pressE');
                
                const labels = {
                    'commonName': 'common-name',
                    'scientificName': 'scientific-name',
                    'family': 'family',
                    'habitat': 'habitat',
                    'diet': 'diet',
                    'conservation': 'conservation',
                    'funFact': 'fun-fact'
                };
                Object.keys(labels).forEach(labelKey => {
                    const elementId = labels[labelKey];
                    const spanElement = document.getElementById(elementId);
                    if (spanElement && spanElement.previousElementSibling) {
                        spanElement.previousElementSibling.innerHTML = t(labelKey);
                    }
                });
            }

            function updateMissionList() {
                missionTitleEl.innerHTML = `${t('missionTitle')} (${foundAnimals.size}/${missionAnimals.length})`;
                missionListEl.innerHTML = '';
                missionAnimals.forEach(animalKey => {
                    const li = document.createElement('li');
                    li.textContent = ANIMALS_DATA[animalKey].commonName;
                    if (foundAnimals.has(animalKey)) {
                        li.classList.add('found');
                    }
                    missionListEl.appendChild(li);
                });
            }
            
            function toggleAnimalCard(show, animal = null) {
                if (show && animal) {
                    selectedAnimal = animal;
                    const data = animal.userData.data;
                    document.getElementById('common-name').textContent = data.commonName;
                    document.getElementById('scientific-name').textContent = data.scientificName;
                    document.getElementById('family').textContent = data.family;
                    document.getElementById('habitat').textContent = data.habitat;
                    document.getElementById('diet').textContent = data.diet;
                    document.getElementById('conservation').textContent = data.conservation;
                    document.getElementById('fun-fact').textContent = data.funFact;
                    animalCardEl.classList.remove('hidden');
                } else {
                    selectedAnimal = null;
                    animalCardEl.classList.add('hidden');
                }
            }
            
            function toggleNearbyAnimalInfo(show, animal = null) {
                if (show && animal && !selectedAnimal) {
                    document.getElementById('nearby-animal-name').textContent = animal.userData.data.commonName;
                    nearbyAnimalInfoEl.classList.remove('hidden');
                } else {
                    nearbyAnimalInfoEl.classList.add('hidden');
                }
            }

            // --- LÓGICA DEL JUEGO ---
            function generateNewMission() {
                const allAnimalKeys = Object.keys(ANIMALS_DATA);
                const shuffled = allAnimalKeys.sort(() => 0.5 - Math.random());
                missionAnimals = shuffled.slice(0, 25);
                foundAnimals.clear();
                missionCompleteEl.classList.add('hidden');
                updateMissionList();
            }

            function handleInteraction(animal) {
                if (!animal) return;
                const animalType = animal.userData.type;
                if (missionAnimals.includes(animalType) && !foundAnimals.has(animalType)) {
                    foundAnimals.add(animalType);
                    updateMissionList();
                    if (foundAnimals.size === missionAnimals.length) {
                        missionCompleteEl.classList.remove('hidden');
                    }
                }
                toggleAnimalCard(true, animal);
            }

            // --- INICIALIZACIÓN DE THREE.JS ---
            function init() {
                // Escena
                scene = new THREE.Scene();
                scene.background = new THREE.Color(0x87CEEB);
                scene.fog = new THREE.Fog(0x70926d, 30, 150);

                // Cámara
                camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
                camera.position.set(0, 5, 10);

                // Renderer
                renderer = new THREE.WebGLRenderer({ antialias: true });
                renderer.setSize(window.innerWidth, window.innerHeight);
                renderer.shadowMap.enabled = true;
                renderer.shadowMap.type = THREE.PCFSoftShadowMap;
                container.appendChild(renderer.domElement);

                // Luces
                const ambientLight = new THREE.AmbientLight(0x607D8B, 0.5);
                scene.add(ambientLight);

                const directionalLight = new THREE.DirectionalLight(0xfff5c1, 0.9);
                directionalLight.position.set(50, 70, -40);
                directionalLight.castShadow = true;
                directionalLight.shadow.mapSize.width = 2048;
                directionalLight.shadow.mapSize.height = 2048;
                directionalLight.shadow.camera.near = 0.5;
                directionalLight.shadow.camera.far = 500;
                directionalLight.shadow.camera.left = -100;
                directionalLight.shadow.camera.right = 100;
                directionalLight.shadow.camera.top = 100;
                directionalLight.shadow.camera.bottom = -100;
                scene.add(directionalLight);

                // Suelo
                const groundGeometry = new THREE.PlaneGeometry(800, 800);
                const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x6B4F3A });
                const ground = new THREE.Mesh(groundGeometry, groundMaterial);
                ground.rotation.x = -Math.PI / 2;
                ground.receiveShadow = true;
                scene.add(ground);

                // Reloj para el delta time
                clock = new THREE.Clock();

                // Generar el mundo
                createForest();
                createWildlife();

                // Añadir Event Listeners
                setupEventListeners();
            }

            // --- GENERACIÓN DEL MUNDO ---
            function createTree(x, z) {
                const group = new THREE.Group();
                const trunkHeight = 8 + Math.random() * 8;
                const trunkRadius = 0.3 + Math.random() * 0.4;
                const trunkGeom = new THREE.CylinderGeometry(trunkRadius * 0.7, trunkRadius, trunkHeight, 8);
                const trunkMat = new THREE.MeshLambertMaterial({ color: 0x4a2e20 });
                const trunk = new THREE.Mesh(trunkGeom, trunkMat);
                trunk.castShadow = true;
                group.add(trunk);
                
                const leavesColors = [0x228B22, 0x006400, 0x556B2F];
                const leavesMat = new THREE.MeshLambertMaterial({ color: leavesColors[Math.floor(Math.random() * leavesColors.length)] });
                for (let i = 0; i < 5; i++) {
                    const leavesGeom = new THREE.SphereGeometry(2 + Math.random() * 1.5, 8, 8);
                    const leaves = new THREE.Mesh(leavesGeom, leavesMat);
                    leaves.position.set((Math.random() - 0.5) * 2, trunkHeight / 2 + (Math.random() * 2), (Math.random() - 0.5) * 2);
                    leaves.castShadow = true;
                    group.add(leaves);
                }
                group.position.set(x, trunkHeight / 2, z);
                return group;
            }

            function createForest() {
                for (let i = 0; i < 400; i++) {
                    const x = (Math.random() - 0.5) * 700;
                    const z = (Math.random() - 0.5) * 700;
                    if (Math.sqrt(x * x + z * z) > 15) scene.add(createTree(x, z));
                }
            }
            
            function createAnimal(type, x, z) {
                const group = new THREE.Group();
                const size = type === 'moose' || type === 'bear' || type === 'bison' ? 1.5 : (type === 'deer' || type === 'elk' ? 1.2 : 0.5);
                const geometry = new THREE.BoxGeometry(size, size, size * 1.5);
                const material = new THREE.MeshLambertMaterial({ color: new THREE.Color(0xffffff).setHex(Math.random() * 0xffffff) });
                const animalMesh = new THREE.Mesh(geometry, material);
                group.add(animalMesh);
                group.position.set(x, size / 2, z);
                group.castShadow = true;
                group.userData = { type, data: ANIMALS_DATA[type], direction: new THREE.Vector3(Math.random() - 0.5, 0, Math.random() - 0.5).normalize(), speed: 0.01 + Math.random() * 0.02 };
                return group;
            }

            function createWildlife() {
                const animalTypes = Object.keys(ANIMALS_DATA);
                for (let i = 0; i < 200; i++) {
                    const type = animalTypes[Math.floor(Math.random() * animalTypes.length)];
                    const x = (Math.random() - 0.5) * 600;
                    const z = (Math.random() - 0.5) * 600;
                    if (Math.sqrt(x * x + z * z) > 20) {
                        const animal = createAnimal(type, x, z);
                        scene.add(animal);
                        animals.push(animal);
                    }
                }
            }

            // --- BUCLE DE ANIMACIÓN ---
            function animate() {
                requestAnimationFrame(animate);
                const delta = clock.getDelta();

                // Movimiento del jugador
                const isRunning = keysPressed['Space'];
                const moveSpeed = (isRunning ? 10.0 : 5.0) * delta;
                if (keysPressed['KeyW'] || keysPressed['ArrowUp']) camera.translateZ(-moveSpeed);
                if (keysPressed['KeyS'] || keysPressed['ArrowDown']) camera.translateZ(moveSpeed);
                if (keysPressed['KeyA'] || keysPressed['ArrowLeft']) camera.translateX(-moveSpeed);
                if (keysPressed['KeyD'] || keysPressed['ArrowRight']) camera.translateX(moveSpeed);
                camera.position.y = 5; // Mantener altura constante

                // Detección de animal cercano
                const playerPos = camera.position;
                let closestAnimal = null;
                let minDistance = 15;
                animals.forEach(animal => {
                    const distance = playerPos.distanceTo(animal.position);
                    if (distance < minDistance) {
                        minDistance = distance;
                        closestAnimal = animal;
                    }
                });
                nearbyAnimal = closestAnimal;
                toggleNearbyAnimalInfo(true, nearbyAnimal);

                // Interacción
                if (eKeyPressed && nearbyAnimal) {
                    handleInteraction(nearbyAnimal);
                    eKeyPressed = false;
                }

                // Movimiento de animales
                animals.forEach(animal => {
                    const data = animal.userData;
                    animal.position.addScaledVector(data.direction, data.speed);
                    if (Math.random() < 0.01 || animal.position.length() > 350) {
                        data.direction.x = Math.random() - 0.5;
                        data.direction.z = Math.random() - 0.5;
                        data.direction.normalize();
                        animal.rotation.y = Math.atan2(data.direction.x, data.direction.z);
                    }
                });

                renderer.render(scene, camera);
            }

            // --- MANEJADORES DE EVENTOS ---
            function setupEventListeners() {
                document.addEventListener('keydown', (e) => {
                    keysPressed[e.code] = true;
                    if (e.code === 'KeyE') eKeyPressed = true;
                    if (e.code === 'Escape') toggleAnimalCard(false);
                });
                document.addEventListener('keyup', (e) => { keysPressed[e.code] = false; });
                
                container.addEventListener('mousedown', () => { isMouseDown = true; });
                document.addEventListener('mouseup', () => { isMouseDown = false; });
                document.addEventListener('mousemove', (e) => {
                    if (isMouseDown) {
                        mouseX -= e.movementX * 0.002;
                        camera.rotation.y = mouseX;
                    }
                });

                window.addEventListener('resize', () => {
                    camera.aspect = window.innerWidth / window.innerHeight;
                    camera.updateProjectionMatrix();
                    renderer.setSize(window.innerWidth, window.innerHeight);
                });
                
                document.getElementById('new-mission-button').addEventListener('click', generateNewMission);
                document.getElementById('close-card-button').addEventListener('click', () => toggleAnimalCard(false));
                document.getElementById('close-card-button-footer').addEventListener('click', () => toggleAnimalCard(false));
            }

            // --- INICIO ---
            init();
            updateUIText();
            generateNewMission();
            animate();
        });