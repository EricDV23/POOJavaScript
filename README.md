Respuestas a las preguntas para estudiar:

¿Qué es un objeto en JavaScript?
Es una estructura de datos independiente que agrupa valores relacionados en pares de clave: valor. Estos valores pueden ser datos (propiedades) o funciones que el objeto puede ejecutar (métodos).

¿Qué diferencia hay entre clase y objeto?
La clase es el plano de construcción o la plantilla teórica (el molde). El objeto es la instancia real y concreta creada a partir de ese molde (la casa ya construida).

¿Qué es un prototipo?
Es un objeto mecanismo del cual otros objetos heredan propiedades y métodos. En JS, en lugar de copiar el comportamiento de una clase al crear un objeto, el objeto mantiene un enlace oculto a su prototipo para "tomar prestadas" sus funciones.

¿Qué hace la palabra new?
Hace cuatro cosas en orden:

Crea un objeto vacío de la nada.

Vincula ese objeto al prototipo de la función constructora.

Asigna el contexto de this a ese nuevo objeto.

Retorna automáticamente el objeto creado.

¿Por qué JS no es realmente orientado a clases?
Porque su naturaleza nativa es el modelo de herencia prototípica. La palabra reservada class introducida en ES6 es solo "azúcar sintáctico"; el motor de JavaScript sigue usando prototipos por detrás para conectar los objetos.

Técnicas
¿Qué diferencia hay entre método dentro del constructor y método en prototype?

Dentro del constructor: El método se duplica y se guarda en la memoria de cada objeto nuevo que crees. Si creas 1000 objetos, habrá 1000 copias idénticas de la función ocupando espacio.

En el prototype: El método se guarda en un solo lugar en la memoria (el prototipo). Todos los objetos creados comparten esa misma función, lo que optimiza drásticamente el rendimiento del sistema.

¿Qué hace extends?
Establece la conexión de herencia entre dos clases. Le dice a JavaScript que la clase hija debe tener acceso a todos los métodos y propiedades de la clase padre.

¿Para qué sirve super()?
Sirve para invocar al constructor de la clase padre desde la clase hija. Es obligatorio llamarlo si la clase hija va a tener su propio constructor, ya que inicializa las propiedades heredadas y permite que this funcione correctamente.

¿Qué es la prototype chain (cadena de prototipos)?
Es el camino de enlaces que recorre JavaScript cuando buscas una propiedad o método en un objeto. Si no lo encuentra en el objeto mismo, lo busca en su prototipo; si no está ahí, va al prototipo del prototipo, y así sucesivamente hasta llegar a Object.prototype. Si llega a null y no lo encuentra, lanza undefined.

Pensamiento
¿Cuándo conviene usar POO y cuándo no?

Conviene: Cuando manejas sistemas medianos o grandes con entidades claras del mundo real que comparten comportamientos (usuarios, cuentas bancarias, componentes de interfaz de usuario) y necesitas que el código sea modular y escalable.

No conviene: En scripts simples de automatización, funciones puramente matemáticas o algoritmos directos donde la Programación Funcional o el código secuencial directo (procedimental) resuelven el problema de forma más rápida y con menos líneas de código.

¿Qué ventaja tiene sobre el código "normal" (estructurado/lineal)?
Evita el desorden de variables y funciones sueltas (código espagueti). Al encapsular la lógica, si hay un error en "CuentaBancaria", sabes exactamente qué archivo o bloque de código debes revisar sin romper el resto de la aplicación.

¿Qué problema resuelve la herencia?
Resuelve la duplicación de código (cumpliendo el principio DRY: Don't Repeat Yourself). Si tienes las clases Auto, Moto y Camión, la herencia te ahorra escribir los métodos arrancar() o frenar() tres veces; los escribes una sola vez en una clase padre llamada Vehículo.