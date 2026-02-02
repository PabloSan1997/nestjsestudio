

export const connection = {
    CONNECTION_STRING: process.env.NODE_MODE == 'development' ? 'Conection string 1' : 'Connection string 2',
    DB: 'MY_SQL',
    DBNAME: 'TEST'
}

export type Connection = {
    CONNECTION_STRING: string,
    DB: string,
    DBNAME: string
}