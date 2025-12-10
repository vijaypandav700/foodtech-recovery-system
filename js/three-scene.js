class CoffeeScene {
    constructor(canvasId, sceneType = 'hero') {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.sceneType = sceneType;
        this.initScene();
        this.createLights();
        
        if (sceneType === 'hero') {
            this.createHeroCoffee();
        } else if (sceneType === 'product') {
            this.createProductCoffee();
        } else if (sceneType === 'story') {
            this.createStoryCoffee();
        } else if (sceneType === 'contact') {
            this.createCoffeeBeans();
        }
        
        this.animate();
        this.setupResize();
    }
    
    initScene() {
        this.scene = new THREE.Scene();
        
        this.camera = new THREE.PerspectiveCamera(
            45,
            this.canvas.clientWidth / this.canvas.clientHeight,
            0.1,
            1000
        );
        this.camera.position.z = 5;
        
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        
        this.clock = new THREE.Clock();
        this.mouseX = 0;
        this.mouseY = 0;
        
        window.addEventListener('mousemove', (e) => {
            this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        });
    }
    
    createLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        directionalLight.castShadow = true;
        this.scene.add(directionalLight);
        
        const spotLight = new THREE.SpotLight(0xd4a574, 0.6);
        spotLight.position.set(-5, 5, 2);
        this.scene.add(spotLight);
    }
    
    createHeroCoffee() {
        const group = new THREE.Group();
        
        const cupGeometry = new THREE.CylinderGeometry(0.8, 0.6, 1.5, 32);
        const cupMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            metalness: 0.3,
            roughness: 0.4
        });
        const cup = new THREE.Mesh(cupGeometry, cupMaterial);
        cup.castShadow = true;
        group.add(cup);
        
        const coffeeGeometry = new THREE.CylinderGeometry(0.78, 0.78, 0.1, 32);
        const coffeeMaterial = new THREE.MeshStandardMaterial({
            color: 0x3d2414,
            metalness: 0.5,
            roughness: 0.3
        });
        const coffee = new THREE.Mesh(coffeeGeometry, coffeeMaterial);
        coffee.position.y = 0.7;
        group.add(coffee);
        
        const handleGeometry = new THREE.TorusGeometry(0.35, 0.08, 16, 32, Math.PI);
        const handleMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            metalness: 0.3,
            roughness: 0.4
        });
        const handle = new THREE.Mesh(handleGeometry, handleMaterial);
        handle.rotation.y = Math.PI / 2;
        handle.rotation.z = Math.PI / 2;
        handle.position.x = 0.9;
        handle.position.y = 0;
        group.add(handle);
        
        for (let i = 0; i < 3; i++) {
            const steamGeometry = new THREE.SphereGeometry(0.15, 16, 16);
            const steamMaterial = new THREE.MeshStandardMaterial({
                color: 0xffffff,
                transparent: true,
                opacity: 0.3,
                metalness: 0.1,
                roughness: 0.9
            });
            const steam = new THREE.Mesh(steamGeometry, steamMaterial);
            steam.position.y = 1 + (i * 0.3);
            steam.position.x = (Math.random() - 0.5) * 0.3;
            steam.position.z = (Math.random() - 0.5) * 0.3;
            steam.userData.baseY = steam.position.y;
            steam.userData.speed = 0.5 + Math.random() * 0.5;
            steam.userData.offset = i * 0.5;
            group.add(steam);
        }
        
        this.coffeeCup = group;
        this.scene.add(group);
    }
    
    createProductCoffee() {
        const bagGeometry = new THREE.BoxGeometry(1, 1.5, 0.3);
        const bagMaterial = new THREE.MeshStandardMaterial({
            color: 0x6f4e37,
            metalness: 0.2,
            roughness: 0.7
        });
        const bag = new THREE.Mesh(bagGeometry, bagMaterial);
        bag.castShadow = true;
        
        const labelGeometry = new THREE.PlaneGeometry(0.8, 0.6);
        const labelMaterial = new THREE.MeshStandardMaterial({
            color: 0xd4a574,
            metalness: 0.1,
            roughness: 0.8
        });
        const label = new THREE.Mesh(labelGeometry, labelMaterial);
        label.position.z = 0.16;
        bag.add(label);
        
        this.productBag = bag;
        this.scene.add(bag);
    }
    
    createStoryCoffee() {
        const group = new THREE.Group();
        
        const numBeans = 20;
        this.beans = [];
        
        for (let i = 0; i < numBeans; i++) {
            const beanGeometry = new THREE.SphereGeometry(0.15, 16, 16);
            beanGeometry.scale(1, 1.4, 0.8);
            
            const beanMaterial = new THREE.MeshStandardMaterial({
                color: 0x3d2414,
                metalness: 0.3,
                roughness: 0.7
            });
            
            const bean = new THREE.Mesh(beanGeometry, beanMaterial);
            
            const angle = (i / numBeans) * Math.PI * 2;
            const radius = 2 + Math.random() * 0.5;
            bean.position.x = Math.cos(angle) * radius;
            bean.position.y = (Math.random() - 0.5) * 2;
            bean.position.z = Math.sin(angle) * radius;
            
            bean.rotation.x = Math.random() * Math.PI;
            bean.rotation.y = Math.random() * Math.PI;
            bean.rotation.z = Math.random() * Math.PI;
            
            bean.userData.speed = 0.2 + Math.random() * 0.3;
            bean.userData.offset = i * 0.1;
            
            this.beans.push(bean);
            group.add(bean);
        }
        
        this.beanGroup = group;
        this.scene.add(group);
    }
    
    createCoffeeBeans() {
        const group = new THREE.Group();
        
        const numBeans = 15;
        this.contactBeans = [];
        
        for (let i = 0; i < numBeans; i++) {
            const beanGeometry = new THREE.SphereGeometry(0.2, 16, 16);
            beanGeometry.scale(1, 1.4, 0.8);
            
            const beanMaterial = new THREE.MeshStandardMaterial({
                color: 0x6f4e37,
                metalness: 0.3,
                roughness: 0.7
            });
            
            const bean = new THREE.Mesh(beanGeometry, beanMaterial);
            
            bean.position.x = (Math.random() - 0.5) * 4;
            bean.position.y = (Math.random() - 0.5) * 4;
            bean.position.z = (Math.random() - 0.5) * 2;
            
            bean.rotation.x = Math.random() * Math.PI;
            bean.rotation.y = Math.random() * Math.PI;
            
            bean.userData.speedX = (Math.random() - 0.5) * 0.5;
            bean.userData.speedY = (Math.random() - 0.5) * 0.5;
            bean.userData.speedZ = (Math.random() - 0.5) * 0.5;
            
            this.contactBeans.push(bean);
            group.add(bean);
        }
        
        this.contactBeanGroup = group;
        this.scene.add(group);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const elapsedTime = this.clock.getElapsedTime();
        
        if (this.sceneType === 'hero' && this.coffeeCup) {
            this.coffeeCup.rotation.y = elapsedTime * 0.3;
            this.coffeeCup.position.y = Math.sin(elapsedTime * 0.5) * 0.1;
            
            this.coffeeCup.rotation.x = this.mouseY * 0.3;
            this.coffeeCup.rotation.z = this.mouseX * 0.3;
            
            this.coffeeCup.children.forEach(child => {
                if (child.userData.speed) {
                    const offset = child.userData.offset || 0;
                    child.position.y = child.userData.baseY + Math.sin(elapsedTime * child.userData.speed + offset) * 0.3;
                    child.scale.x = 1 + Math.sin(elapsedTime * child.userData.speed + offset) * 0.2;
                    child.scale.y = 1 + Math.sin(elapsedTime * child.userData.speed + offset) * 0.2;
                    child.scale.z = 1 + Math.sin(elapsedTime * child.userData.speed + offset) * 0.2;
                }
            });
        }
        
        if (this.sceneType === 'product' && this.productBag) {
            this.productBag.rotation.y = elapsedTime * 0.5;
            this.productBag.position.y = Math.sin(elapsedTime * 0.8) * 0.15;
            
            this.productBag.rotation.x = this.mouseY * 0.2;
            this.productBag.rotation.z = this.mouseX * 0.2;
        }
        
        if (this.sceneType === 'story' && this.beanGroup) {
            this.beanGroup.rotation.y = elapsedTime * 0.1;
            
            this.beans.forEach(bean => {
                bean.rotation.x += bean.userData.speed * 0.01;
                bean.rotation.y += bean.userData.speed * 0.01;
                bean.position.y += Math.sin(elapsedTime * bean.userData.speed + bean.userData.offset) * 0.001;
            });
        }
        
        if (this.sceneType === 'contact' && this.contactBeanGroup) {
            this.contactBeans.forEach(bean => {
                bean.rotation.x += 0.01;
                bean.rotation.y += 0.01;
                
                bean.position.x += bean.userData.speedX * 0.01;
                bean.position.y += bean.userData.speedY * 0.01;
                bean.position.z += bean.userData.speedZ * 0.01;
                
                if (Math.abs(bean.position.x) > 3) bean.userData.speedX *= -1;
                if (Math.abs(bean.position.y) > 3) bean.userData.speedY *= -1;
                if (Math.abs(bean.position.z) > 2) bean.userData.speedZ *= -1;
            });
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    setupResize() {
        window.addEventListener('resize', () => {
            if (!this.canvas) return;
            
            this.camera.aspect = this.canvas.clientWidth / this.canvas.clientHeight;
            this.camera.updateProjectionMatrix();
            
            this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        });
    }
}

window.CoffeeScene = CoffeeScene;
