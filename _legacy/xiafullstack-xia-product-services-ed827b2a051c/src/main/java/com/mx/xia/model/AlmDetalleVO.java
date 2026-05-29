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
public class AlmDetalleVO {
	@NotNull
	@JsonProperty("id")
	private int id;
	@NotNull
	@JsonProperty("idAlmOrigen")
	private int idAlmOrigen;
	@NotNull
	@JsonProperty("almOrigenDescripcion")
	private String almOrigenDescripcion;
	@NotNull
	@JsonProperty("idProd")
	private int idProd;
	@NotNull
	@JsonProperty("idUnidadMedida")
	private int idUnidadMedida;
	@NotNull
	@JsonProperty("unidadMedidaDes")
	private String unidadMedidaDes;
	@NotNull
	@JsonProperty("desCortaProd")
	private String  desCortaProd;
	@NotNull
	@JsonProperty("desLargaProd")
	private String  desLargaProd;
	@NotNull
	@JsonProperty("facConvert")
	private double facConvert;
	@NotNull
	@JsonProperty("cantidad")
	private double cantidad;
	@NotNull
	@JsonProperty("codigoSku")
	private String  codigoSku;
	@NotNull
	@JsonProperty("idSubUnidadMedida")
	private int idSubUnidadMedida;
	@NotNull
	@JsonProperty("subUnidadMedidaDes")
	private String subUnidadMedidaDes;
	@NotNull
	@JsonProperty("precioVta")
	private Double precioVta;
}
