package com.mx.xia.model;

import javax.validation.constraints.NotNull;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Generated;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Generated
public class ImpuestoVO {


	@JsonProperty("idImpuesto")
	private int id;
	
	@NotNull
	@JsonProperty("tipoImpuesto")
	private String tipoImpuesto;
	
	@NotNull
	@JsonProperty("descripcion")
	private String descripcion;
	
	@NotNull
	@JsonProperty("claveImpuesto")
	private String claveImpuesto;
	
	@NotNull
	@JsonProperty("porcentaje")
	private double porcentaje;
	
	@NotNull
	@JsonProperty("aplicacion")
	private String aplicacion;
	
}
