package com.mx.xia.entity;

import java.io.Serializable;
import java.util.Date;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;
import javax.persistence.Temporal;
import javax.persistence.TemporalType;
import org.springframework.validation.annotation.Validated;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
@Validated
@Table(name = "LU_ALMACEN", schema="system_xia_transactional")
@Entity
public class LuAlmacenEntity implements Serializable {

	private static final long serialVersionUID = 1L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Integer id;

	@Column(name = "id_unidadoperativa")
	private Integer idUniOper;

	@Column(name = "sysuo_codiog")
	private String sysuoCodiog;

	@Column(name = "cfgalm_codigo")
	private String erpCode;

	@Column(name = "cfgalm_descripcion")
	private String description;

	@Column(name = "cfgalm_contacto")
	private String cfgalmContacto;

	@Column(name = "cfgalm_direccion")
	private String location;

	@Column(name = "locacion_almacen_id")
	private Integer idLocacion;

	@Column(name = "cfgalm_default")
	private Integer cfgalmDefault;

	@Column(name = "CFGALM_TIPO1")
	private Integer cfgalmTipo1;

	@Column(name = "CFGALM_TIPO2")
	private Integer cfgalmTipo2;

	@Column(name = "CFGALM_TIPO3")
	private Integer cfgalmTipo3;

	@Column(name = "CFGALM_TIPO4")
	private Integer cfgalmTipo4;

	@Column(name = "S_CONTROL")
	private Integer sControl;

	@Column(name = "cfgalm_tipodef")
	private String storeKind;

	@Column(name = "S_FECHA")
	@Temporal(TemporalType.TIMESTAMP)
	private Date creationDate;

	@Column(name = "S_USUARIO")
	private String sUsuario;

}
