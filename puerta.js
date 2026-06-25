// --- CLASE PRINCIPAL DE LA PUERTA (Traducida de TypeScript) ---
var VisorPuerta3D = /** @class */ (function () {
    function VisorPuerta3D(contenedorId, sliderId, valorTextoId) {
        var _this = this;
        this.animate = function () {
            requestAnimationFrame(_this.animate);
            _this.controls.update();
            _this.renderer.render(_this.scene, _this.camera);
        };
        // Datos tridimencionales reales extraidos de los vertices del modelo de blender
        this.bisagraX = -0.858492;
        this.bisagraY = 2.0;
        this.bisagraZ = -0.769117;
        this.topeIzquierdoX = -2.43027;
        // Este es el Contructor el que se encarga de coordinar el arranque del programa 
        this.initThree(contenedorId);
        this.crearIluminacion();
        this.crearEntorno();
        this.crearEstructura();
        this.configurarEventos(sliderId, valorTextoId);
        this.animate();
    }

    // Inicializa el motor 3D, los que llevan New comienza el lienzo virtual
    VisorPuerta3D.prototype.initThree = function (contenedorId) {
        var _this = this;
        var contenedor = document.getElementById(contenedorId);
        if (!contenedor)
            throw new Error("No se encontr\u00F3 el contenedor: " + contenedorId);
            
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x1a1a1a);
        
        this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        this.camera.position.set(-2, 4, 5);
        
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        contenedor.appendChild(this.renderer.domElement);
        
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.target.set(-1.6, 1.4, -0.9);
        
        window.addEventListener('resize', function () { return _this.onWindowResize(); });
    };

    VisorPuerta3D.prototype.crearIluminacion = function () {
        var lightAmbiente = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(lightAmbiente);
        var lightDirecta = new THREE.DirectionalLight(0xffffff, 0.8);
        lightDirecta.position.set(5, 10, 7);
        lightDirecta.castShadow = true;
        this.scene.add(lightDirecta);
    };

    VisorPuerta3D.prototype.crearEntorno = function () {
        var materialSuelo = new THREE.MeshStandardMaterial({ color: 0x252525, roughness: 0.8 });
        var sueloGeo = new THREE.PlaneGeometry(20, 20);
        var suelo = new THREE.Mesh(sueloGeo, materialSuelo);
        suelo.rotation.x = -Math.PI / 2;
        suelo.position.y = -1.18;
        suelo.receiveShadow = true;
        this.scene.add(suelo);
    };

    VisorPuerta3D.prototype.crearEstructura = function () {
        var materialMarco = new THREE.MeshStandardMaterial({ color: 0x3c3ca8, roughness: 0.4 });
        var materialPuerta = new THREE.MeshStandardMaterial({ color: 0x32c832, roughness: 0.3 });
        
        // Poste Izquierdo
        var marcoIzqGeo = new THREE.BoxGeometry(0.4002, 4.0, 0.4);
        var marcoIzq = new THREE.Mesh(marcoIzqGeo, materialMarco);
        marcoIzq.position.set(-2.63037, 1.98968, -0.97146);
        marcoIzq.castShadow = true;
        this.scene.add(marcoIzq);
        
        // Poste Derecho
        var marcoDerGeo = new THREE.BoxGeometry(0.4, 4.0, 0.4);
        var marcoDer = new THREE.Mesh(marcoDerGeo, materialMarco);
        marcoDer.position.set(-0.65849, 2.00216, -0.96912);
        marcoDer.castShadow = true;
        this.scene.add(marcoDer);
        
        // Componente Puerta con Bisagra Fija
        this.pivotePuerta = new THREE.Group();
        this.pivotePuerta.position.set(this.bisagraX, this.bisagraY, this.bisagraZ);
        this.scene.add(this.pivotePuerta);
        
        var anchoPuertaReal = this.bisagraX - this.topeIzquierdoX;
        var altoPuertaReal = 3.8;
        var grosorPuertaReal = 0.15;
        
        var puertaGeo = new THREE.BoxGeometry(anchoPuertaReal, altoPuertaReal, grosorPuertaReal);
        var puertaMesh = new THREE.Mesh(puertaGeo, materialPuerta);
        
        // Desplazamiento local interno para fijar pivote en la esquina
        puertaMesh.position.set(-anchoPuertaReal / 2, -0.01, -grosorPuertaReal / 2);
        puertaMesh.castShadow = true;
        this.pivotePuerta.add(puertaMesh);
    };

    VisorPuerta3D.prototype.configurarEventos = function (sliderId, valorTextoId) {
        var _this = this;
        var slider = document.getElementById(sliderId);
        var txtValor = document.getElementById(valorTextoId);
        if (slider && txtValor) {
            slider.addEventListener('input', function (e) {
                var target = e.target;
                var grados = parseFloat(target.value);
                txtValor.textContent = grados.toString();
                // Rotación sobre el Eje Y vertical
                _this.pivotePuerta.rotation.y = (grados * Math.PI) / 180;
            });
        }
    };

    VisorPuerta3D.prototype.onWindowResize = function () {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    };
    return VisorPuerta3D;
}());

// Inicialización automática
document.addEventListener('DOMContentLoaded', function () {
    new VisorPuerta3D('canvas3d', 'angulo', 'valAngulo');
});