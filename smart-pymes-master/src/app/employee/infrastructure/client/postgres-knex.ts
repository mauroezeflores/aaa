import knex, {Knex} from "knex";

export class PostgresClient {
    client: Knex;
    constructor(){
        this.client = knex({
            client: 'pg',
            connection: process.env.DATABASE_URL,
            pool: {min: 0, max: 10}
        })
    }

    get raw(){
        return this.client.raw.bind(this.client)
    }

    get transaction(){
        return this.client.transaction.bind(this.client)
    }

    get employee(){
        return this.client('employee')
    }

    get attendance(){
        return this.client('attendance')
    }
}