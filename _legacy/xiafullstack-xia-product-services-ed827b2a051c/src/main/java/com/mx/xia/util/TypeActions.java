package com.mx.xia.util;

public enum TypeActions {

	ENTRADA("ENTRADA"),
	NUEVA_ENTRADA("NUEVA_ENTRADA"),
	SALIDA("SALIDA");
	

	
	private final String type;
	
	TypeActions(String type) {
		this.type = type;
	}
	
	public String type() {
		return this.type;
	}

}
