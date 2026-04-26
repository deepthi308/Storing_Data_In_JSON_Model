sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
], (UIComponent, JSONModel) => {
    "use strict";

    return UIComponent.extend("com.mandeep.zstoringdatainmodel.Component", {

        metadata: {
            manifest: "json"
        },

        init() {
            //Call parent init
            UIComponent.prototype.init.apply(this, arguments);

            //Initialize Router
            this.getRouter().initialize();

            //Personal Model
            const oPersonalModel = new JSONModel({
                name: "",
                email: "",
                phone: ""
            });

            //Address Model
            const oAddressModel = new JSONModel({
                street: "",
                city: "",
                pincode: ""
            });

            //Set models globally to the Component
            this.setModel(oPersonalModel, "personal");
            this.setModel(oAddressModel, "address");
        }

    });
});