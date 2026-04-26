/*global QUnit*/

sap.ui.define([
	"com/mandeep/zstoringdatainmodel/controller/EmployeeRegistration.controller"
], function (Controller) {
	"use strict";

	QUnit.module("EmployeeRegistration Controller");

	QUnit.test("I should test the EmployeeRegistration controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
