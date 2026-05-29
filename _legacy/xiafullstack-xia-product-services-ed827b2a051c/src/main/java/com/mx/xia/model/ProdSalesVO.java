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
public class ProdSalesVO {
	
	@NotNull
	@JsonProperty("id")
	private int id;
	@NotNull
	@JsonProperty("codigoSku")
	private String codigoSku;
	@NotNull
	@JsonProperty("desCortaProd")
	private String  desCortaProd;
	@NotNull
	@JsonProperty("desLargaProd")
	private String  desLargaProd;
	@NotNull
	@JsonProperty("stockMin")
	private double stockMin;
	@NotNull
	@JsonProperty("stockMax")
	private double stockMax;
	@NotNull
	@JsonProperty("stockAct")
	private double stockAct;
	@NotNull
	@JsonProperty("facConvert")
	private double facConvert;
	@NotNull
	@JsonProperty("idAlm")
	private int idAlm;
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
	@JsonProperty("idSubUnidadMedida")
	private int idSubUnidadMedida;
	@NotNull
	@JsonProperty("subUnidadMedidaDes")
	private String subUnidadMedidaDes;
	
	@NotNull
	@JsonProperty("producCodbarras")
	private String producCodbarras;
	
	@NotNull
	@JsonProperty("producCodigo")
	private String producCodigo;
	
	@JsonProperty("LuFabricanteVO")
	private LuFabricanteVO luFabricanteVO;

	@JsonProperty("LuMarcaVO")
	private LuMarcaVO luMarcaVO;
	
	@JsonProperty("LuPresentacionVO")
	private LuPresentacionVO LuPresentacionVO;
	
	@JsonProperty("LuSegmentoVO")
	private LuSegmentoVO LuSegmentoVO;
	
	@JsonProperty("listaPrecioVO")
	private ListaPrecioVO listaPrecioVO;
	

}
