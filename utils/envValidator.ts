import * as dotenv from 'dotenv';
dotenv.config();

export function validatorEnviroment():{baseURI:string}{
    const baseURI = process.env.BASE_URI;
    if(!baseURI || baseURI.trim()===''){
        throw new Error(
            'ERROR DE CONFIGURACION: La variable de entorno "BASE_URI" no está definida.\n'+
            'Favor, asegurarse de crear un archivo .env basado en la plantilla .env.example.'
        );
    };
    
    return{
        baseURI
    }
}