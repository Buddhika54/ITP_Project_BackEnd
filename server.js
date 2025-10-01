const express = require('express');
const app = express();
const cors = require('cors');
const dotenv = require('dotenv');

const port =3001;
const host = 'localhost';
const mongoose = require('mongoose');
const router = require('./router');
const empRouter = require('./Emp/empRouter')
const supRouter = require('./Supplier/supRouter')
const memRouter = require('./Member/memRouter')
const contactRouter = require('./Contact/contactRouter')
const inquiryRouter = require('./Inquiry/inquiryRouter')
const leaveRouter = require('./routes/leave')
const settingRouter = require('./routes/setting')
const adminDashRouter = require('./routes/adminDashboard')
const attendanceRouter = require('./routes/attendance')

const inventoryRoutes = require('./routes/inventory');
const supplierRoutes = require('./routes/suppliers');
const dashboardRoutes = require('./routes/dashboard');
const emailRoutes = require('./routes/email');
const notificationRoutes = require('./routes/notifications');
const reportRoutes = require('./routes/reports');
const warehouseRoutes = require('./routes/warehouses');
const purchaseOrderRoutes = require('./routes/purchaseOrders'); 
const ordersRoutes = require('./routes/orders');

const machineRouter= require("./routes/machineRoutes");
const maintenanceRouter = require("./routes/maintenanceRoutes");
const technicianRouter =require("./routes/technicianRoutes")
const assignRouter = require("./routes/assignRoutes");

const deliveryRoutes =require( "./routes/deliveryRoutes");


app.use(cors());
app.use(express.json());

const uri = 'mongodb+srv://buddhikaeranga54:9563@cluster1.cmszlan.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1';

const connect = async () => {
    try{
        await mongoose.connect(uri);
        console.log('Connected to mongoDB');
    }
    catch(error){
        console.log('MongoDB Error: ',error);
    }
};

connect();

const server = app.listen(3001, '127.0.0.1', () => {
    console.log(`Node server is listening to ${server.address().port}`)
});

// Import services
const stockMonitorService = require('./services/stockMonitorService');
dotenv.config();

// Routes
app.use('/api/inventory', inventoryRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/warehouses', warehouseRoutes);
app.use('/api/purchase-orders', purchaseOrderRoutes); 
app.use('/api/orders', ordersRoutes);

app.use("/Machine",machineRouter);
app.use("/Maintenance", maintenanceRouter);
app.use("/Technician", technicianRouter);
app.use("/Assign",assignRouter);

app.use("/api/deliveries", deliveryRoutes);

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Tea Factory API is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler
app.use('all', (req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

 // Start stock monitoring service
  stockMonitorService.startMonitoring();

app.use(express.static('public/uploads'));
app.use('/api', router);
app.use('/api/Emp', empRouter);
app.use('/api/Suplier',supRouter);
app.use('/api/Member',memRouter);
app.use('/api/contact',contactRouter)
app.use('/api/inquiry',inquiryRouter)
app.use('/api/leave', leaveRouter)
app.use('/api/setting',settingRouter)
app.use('/api/dashboard',adminDashRouter)
app.use('/api/attendance',attendanceRouter)