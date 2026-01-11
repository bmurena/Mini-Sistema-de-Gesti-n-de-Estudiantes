interface IEstudiante {
    id: number;
    nombre: string;
    edad: number;
    carrera: string;
    activo: boolean;
    promedio: number;
}

interface IResultado<T> {
    ok: boolean;
    mensaje: string;
    data?: T;
}

class Estudiante implements IEstudiante {
    constructor(
        public id: number,
        public nombre: string,
        public edad: number,
        public carrera: string,
        public activo: boolean = true,
        public promedio: number = 0
    ) {}
}

class SistemaEstudiantes {
    private estudiantes: Estudiante[] = [];

    //Agregar estudiante
    agregar(est: Estudiante): IResultado<Estudiante> {

        //Validar ID repetido
        for (let i = 0; i < this.estudiantes.length; i++) {
            if (this.estudiantes[i].id === est.id) {
                return { ok: false, mensaje: "ID ya existente" };
            }
        }

        //Validar edad
        if (est.edad < 15 || est.edad > 80) {
            return { ok: false, mensaje: "Edad inválida" };
        }

        //Validar promedio
        if (est.promedio < 0 || est.promedio > 10) {
            return { ok: false, mensaje: "Promedio inválido" };
        }

        this.estudiantes.push(est);
        return { ok: true, mensaje: "Estudiante agregado correctamente", data: est };
    }

    //Listar todos
    listar(): Estudiante[] {
        return this.estudiantes;
    }

    //Buscar por ID 
    buscarPorId(id: number): IResultado<Estudiante> {
        for (let i = 0; i < this.estudiantes.length; i++) {
            if (this.estudiantes[i].id === id) {
                return { ok: true, mensaje: "Estudiante encontrado", data: this.estudiantes[i] };
            }
        }
        return { ok: false, mensaje: "Estudiante no encontrado" };
    }

    //Actualizar promedio
    actualizarPromedio(id: number, nuevoPromedio: number): IResultado<Estudiante> {
        if (nuevoPromedio < 0 || nuevoPromedio > 10) {
            return { ok: false, mensaje: "Promedio inválido" };
        }

        for (let i = 0; i < this.estudiantes.length; i++) {
            if (this.estudiantes[i].id === id) {
                this.estudiantes[i].promedio = nuevoPromedio;
                return { ok: true, mensaje: "Promedio actualizado", data: this.estudiantes[i] };
            }
        }

        return { ok: false, mensaje: "Estudiante no encontrado" };
    }

    //Cambiar estado activo/inactivo
    cambiarEstado(id: number, activo: boolean): IResultado<Estudiante> {
        for (let i = 0; i < this.estudiantes.length; i++) {
            if (this.estudiantes[i].id === id) {
                this.estudiantes[i].activo = activo;
                return { ok: true, mensaje: "Estado actualizado", data: this.estudiantes[i] };
            }
        }
        return { ok: false, mensaje: "Estudiante no encontrado" };
    }

    //Listar solo activos 
    listarActivos(): Estudiante[] {
        let activos: Estudiante[] = [];

        for (let i = 0; i < this.estudiantes.length; i++) {
            if (this.estudiantes[i].activo === true) {
                activos.push(this.estudiantes[i]);
            }
        }

        return activos;
    }

    //Promedio general 
    promedioGeneral(): number {
        if (this.estudiantes.length === 0) return 0;

        let suma = 0;

        for (let i = 0; i < this.estudiantes.length; i++) {
            suma += this.estudiantes[i].promedio;
        }

        return suma / this.estudiantes.length;
    }
}

//Ejemplo de uso
 
function mostrarEstudiantes(lista: Estudiante[]) {
    for (let i = 0; i < lista.length; i++) {
        console.log(
            "ID:", lista[i].id,
            "| Nombre:", lista[i].nombre,
            "| Edad:", lista[i].edad,
            "| Carrera:", lista[i].carrera,
            "| Activo:", lista[i].activo,
            "| Promedio:", lista[i].promedio
        );
    }
}

//Demo mínima

function ejecutarDemoMinima(sistema: SistemaEstudiantes): void {

    console.log("Agregando estudiantes...");
    sistema.agregar(new Estudiante(1, "Mateo", 20, "Software", true, 8));
    sistema.agregar(new Estudiante(2, "Danny", 19, "Software", true, 9));
    sistema.agregar(new Estudiante(3, "Anthony", 20, "Software", true, 7));

    console.log("\nLista de estudiantes:");
    mostrarEstudiantes(sistema.listar());

    console.log("\nBuscar estudiante con id 1:");
    let resultado = sistema.buscarPorId(1);
    if (resultado.ok && resultado.data) {
        let e = resultado.data;
        console.log("ID:", e.id, "Nombre:", e.nombre, "Promedio:", e.promedio);
    } else {
        console.log("No encontrado");
    }

    console.log("\nActualizar promedio del id 1:");
    console.log(sistema.actualizarPromedio(1, 9));

    console.log("\nCambiar estado del id 1 a inactivo:");
    console.log(sistema.cambiarEstado(1, false));

    console.log("\nEstudiantes activos:");
    mostrarEstudiantes(sistema.listarActivos());

    console.log("\nPromedio general:");
    console.log(sistema.promedioGeneral());
}

// Ejecutar demo mínima

const sistema = new SistemaEstudiantes();
ejecutarDemoMinima(sistema);
