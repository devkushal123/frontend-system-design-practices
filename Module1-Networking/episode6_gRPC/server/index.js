const PROTO_PATH = './customers.proto';

const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  arrays: true,
});

const customerProto = grpc.loadPackageDefinition(packageDefinition);

const server = new grpc.Server();
const customers = [
    {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@example.com',
        age: 30,
        address: '123 Main St, Anytown, USA'
    },
    {
        id: 2,
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        age: 25,
        address: '456 Oak Ave, Somewhere, USA'
    }]
server.addService(customerProto.CustomerService.service, {
    getAll: (call, callback) => {
        callback(null, { customers });
    },
    get: (call, callback) => {
        callback(null, { customer: customers.find(c => c.id === call.request.id) });
    },
    insert: (call, callback) => {    
        const newCustomer = {
            id: customers.length + 1,
            name: call.request.name,
            email: call.request.email,
            age: call.request.age,
            address: call.request.address
        };
        customers.push(newCustomer);
        callback(null, { customer: newCustomer });
    },
    update: (call, callback) => {
        const customer = customers.find(c => c.id === call.request.id);
        if (customer) {
            customer.name = call.request.name;
            customer.email = call.request.email;
            customer.age = call.request.age;
            customer.address = call.request.address;
            callback(null, { customer });
        } else {
            callback(new Error('Customer not found'));
        }
    },
    remove: (call, callback) => {
        const index = customers.findIndex(c => c.id === call.request.id);
        if (index !== -1) {
            customers.splice(index, 1);
            callback(null, {});
        } else {
            callback(new Error('Customer not found'));
        }
    }
});

server.bindAsync("127.0.0.1:50051", grpc.ServerCredentials.createInsecure(), () => {
    console.log("Server running at http://127.0.0.1:50051");
    server.start();
});