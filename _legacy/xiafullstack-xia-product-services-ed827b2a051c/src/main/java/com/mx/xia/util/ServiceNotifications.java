package com.mx.xia.util;

public enum ServiceNotifications {

	/**
	 * HAPPY PATH CODES
	 */
	HPXIAXIAMEX001("Store added successfully"),
	HPXIAXIAMEX002("Store updated successfully"),
	HPXIAXIAMEX003("deleted successfully"),
	HPXIAXIAMEX004("List successfully"),
	HPXIAXIAMEX005("Login successfully"),
	HPXIAXIAMEX006("List successfully"),
	HPXIAXIAMEX007("List successfully"),
	HPXIAXIAMEX008("ID, Not found"),
	/**
	 * ERROR CODES
	 */
	ERRXIAXIAMEX004("Empty or null fields"),
	ERRXIAXIAMEX005("Object NotFound");
	
	
	

	private final String message;

	ServiceNotifications(String message) {
		this.message = message;
	}

	public String message() {
		return this.message;
	}
}
