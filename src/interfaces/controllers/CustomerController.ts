import { CreateCustomerUseCase } from "../../application/use-cases/customer/create-customer.usecase";
import { GetCustomersUseCase } from "../../application/use-cases/customer/get-customers.usecase";
import { GetCustomerByIdUseCase } from "../../application/use-cases/customer/get-customer-by-id.usecase";
import { DeleteCustomerUseCase } from "../../application/use-cases/customer/delete-customer.usecase";
import { UpdateCustomerUseCase } from "../../application/use-cases/customer/update-customer.usecase";

export class CustomerController {

    constructor(
        private readonly createCustomer: CreateCustomerUseCase,
        private readonly getCustomersUseCase: GetCustomersUseCase,
        private readonly getCustomerById: GetCustomerByIdUseCase,
        private readonly deleteCustomer: DeleteCustomerUseCase,
        private readonly updateCustomer: UpdateCustomerUseCase

    ){}

    async getAll() {
        try {
            return await this.getCustomersUseCase.execute();
        } catch (error) {
            return this.handleError(error);
        }
    }

    async getByCode(id: string) {
        try {
            return await this.getCustomerById.execute(id);
        } catch (error) {
            return this.handleError(error);
        }
    }

    async create(data: any) {
        try {
            this.validateCreate(data);
            return await this.createCustomer.execute(data);
        } catch (error) {
            return this.handleError(error);
        }
    }

    async update(code: string, data: any) {
        try {
            return await this.updateCustomer.execute(code, data);
        } catch (error) {
            return this.handleError(error);
        }
    }

    async delete(id: string) {
        try {
            return await this.deleteCustomer.execute(id);
        } catch (error) {
            return this.handleError(error);
        }
    }

    private validateCreate(data: any) {
        if (!data.name) throw new Error("Name is required");
        if (!data.email) throw new Error("Email is required");
        
    }

    private handleError(error: any) {
        console.error(error);
        return {
            success: false,
            message: error.message || "Internal Server Error",
        };
    }
}