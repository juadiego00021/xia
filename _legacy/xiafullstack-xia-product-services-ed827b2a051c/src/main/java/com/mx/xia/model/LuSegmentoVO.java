package com.mx.xia.model;

import java.util.Date;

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
public class LuSegmentoVO {
	
	@JsonProperty("id")
	private int id;
	
	@NotNull
	@JsonProperty("prosegCodigo")
	private String prosegCodigo;
	
	@NotNull
	@JsonProperty("prosegDescripcion")
	private String prosegDescripcion;
	
	@NotNull
	@JsonProperty("sControl")
	private int sControl;
	
	@NotNull
	@JsonProperty("sFecha")
	private Date sFecha;
	
	@NotNull
	@JsonProperty("sUsuario")
	private String sUsuario;

}
