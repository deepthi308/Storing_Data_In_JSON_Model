sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.mandeep.zstoringdatainmodel.controller.EmployeeSummary", {

        onInit() {
            const oRouter = this.getOwnerComponent().getRouter();
            const oRoute = oRouter.getRoute("RouteEmployeeSummary")
            oRoute.attachPatternMatched(this._attachPatternMatched, this);
        },

        _attachPatternMatched() {
            const oComponent = this.getOwnerComponent();
            const oPersonalModel = oComponent.getModel("personal");
            const oAddressModel = oComponent.getModel("address");

            const sName = oPersonalModel.getProperty("/name");
            const sEmail = oPersonalModel.getProperty("/email");
            const sPhone = oPersonalModel.getProperty("/phone");
            const sStreet = oAddressModel.getProperty("/street");
            const sCity = oAddressModel.getProperty("/city");
            const sPincode = oAddressModel.getProperty("/pincode");

            this.byId("nameText").setText(sName);
            this.byId("emailText").setText(sEmail);
            this.byId("phoneText").setText(sPhone);
            this.byId("streetText").setText(sStreet);
            this.byId("cityText").setText(sCity);
            this.byId("pincodeText").setText(sPincode);
        },

        onNavButtonPress() {
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteEmployeeRegistration");
        }
    });
});