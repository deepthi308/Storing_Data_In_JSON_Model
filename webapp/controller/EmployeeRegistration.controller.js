sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("com.mandeep.zstoringdatainmodel.controller.EmployeeRegistration", {

        onInit() {
        },

        onPreviewPress() {
            //Step 1: Get values from input fields
            const oView = this.getView();
            const sName = oView.byId("nameInput").getValue();
            const sEmail = oView.byId("emailInput").getValue();
            const sPhone = oView.byId("phoneInput").getValue();
            const sStreet = oView.byId("streetInput").getValue();
            const sCity = oView.byId("cityInput").getValue();
            const sPincode = oView.byId("pincodeInput").getValue();


            //Step 2: Set values to model
            const oComponent = this.getOwnerComponent();
            const oPersonalModel = oComponent.getModel("personal");
            const oAddressModel = oComponent.getModel("address");
            oPersonalModel.setProperty("/name", sName);
            oPersonalModel.setProperty("/email", sEmail);
            oPersonalModel.setProperty("/phone", sPhone);
            oAddressModel.setProperty("/street", sStreet);
            oAddressModel.setProperty("/city", sCity);
            oAddressModel.setProperty("/pincode", sPincode);

            //Step 3: Navigate
            oComponent.getRouter().navTo("RouteEmployeeSummary");
        }

    });
});