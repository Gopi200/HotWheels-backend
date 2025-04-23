/**
 * This is a standard mysql error
 * @author Finn Tigchelaar
 */
export interface MysqlError {
    error: string;
    code: string;
    errno: number;
    sql: string;
    sqlstate: string;
    sqlmessage: string;
};