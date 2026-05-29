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
public class LuImagenVO {
	
	@JsonProperty("id")
	private int id;
	
	@NotNull
	@JsonProperty("idProduct")
	private int idProduct;
	
	@NotNull
	@JsonProperty("descriptionSort")
	private String descriptionSort;
	
	@NotNull
	@JsonProperty("descriptionLong")
	private String descriptionLong;
	
	@NotNull
	@JsonProperty("imagen")
	private byte[] imagen;
	
	@NotNull
	@JsonProperty("imagenB64")
	private String imagenB64;

	@NotNull
	@JsonProperty("sFecha")
	private Date sFecha;
	
}
