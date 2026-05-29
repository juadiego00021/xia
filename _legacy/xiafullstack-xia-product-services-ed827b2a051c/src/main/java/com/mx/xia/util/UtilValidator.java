package com.mx.xia.util;

import java.math.BigDecimal;
import java.util.stream.Stream;

import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import com.mx.xia.model.ImpuestoGpoRelVO;
import com.mx.xia.model.ImpuestoGpoVO;
import com.mx.xia.model.ImpuestoProdGpoVO;
import com.mx.xia.model.ImpuestoVO;
import com.mx.xia.model.ListaPrecioVO;
import com.mx.xia.model.LuFabricanteVO;
import com.mx.xia.model.LuImagenVO;
import com.mx.xia.model.LuMarcaVO;
import com.mx.xia.model.LuPresentacionVO;
import com.mx.xia.model.LuProductoVO;
import com.mx.xia.model.LuSegmentoVO;
import com.mx.xia.model.LuSubUnidadVO;
import com.mx.xia.model.LuUnidadVO;
import com.mx.xia.model.UserAlmacenVO;

@Component
public class UtilValidator {
	
	public boolean isIdEmpty(Integer input) {
		boolean hasNullOrEmptyString = false;
				
		hasNullOrEmptyString = Stream
				.of(input)
				.anyMatch(x -> x == null ||  x <= 0);
		return hasNullOrEmptyString;
	}
	
	public boolean isPresentacionEmpty(LuPresentacionVO input) {
		boolean hasNullOrEmptyString = false;
		
		hasNullOrEmptyString = Stream
				.of(input.getPropreCodigo(), input.getPropreDescripcion(), 
						input.getSUsuario())
				.anyMatch(x -> x == null || x.isEmpty());
		
		hasNullOrEmptyString = Stream
				.of(input.getSControl() )
				.anyMatch(x -> x == null ||  x <= 0);
		return hasNullOrEmptyString;
	}
	
	public boolean isMarcaEmpty(LuMarcaVO input) {
		boolean hasNullOrEmptyString = false;
		
		hasNullOrEmptyString = Stream
				.of(input.getPromarCodigo(), input.getPromarDescripcion(), 
						input.getSUsuario())
				.anyMatch(x -> x == null || x.isEmpty());
		
		hasNullOrEmptyString = Stream
				.of(input.getSControl() )
				.anyMatch(x -> x == null ||  x <= 0);
		return hasNullOrEmptyString;
	}
	
	public boolean isFabricanteEmpty(LuFabricanteVO input) {
		boolean hasNullOrEmptyString = false;
		
		hasNullOrEmptyString = Stream
				.of(input.getProfteCodigo(), input.getProfteDescripcion(), 
						input.getSUsuario())
				.anyMatch(x -> x == null || x.isEmpty());
		
		hasNullOrEmptyString = Stream
				.of(input.getSControl() )
				.anyMatch(x -> x == null ||  x <= 0);
		return hasNullOrEmptyString;
	}
	
	public boolean isSegmentoEmpty(LuSegmentoVO input) {
		boolean hasNullOrEmptyString = false;
		
		hasNullOrEmptyString = Stream
				.of(input.getProsegCodigo(), input.getProsegDescripcion(), 
						input.getSUsuario())
				.anyMatch(x -> x == null || x.isEmpty());
		
		hasNullOrEmptyString = Stream
				.of(input.getSControl() )
				.anyMatch(x -> x == null ||  x <= 0);
		return hasNullOrEmptyString;
	}
	
	public boolean isUnidadEmpty(LuUnidadVO input) {
		boolean hasNullOrEmptyString = false;
		
		hasNullOrEmptyString = Stream
				.of(input.getProundCodigo(), input.getProundDescripcion(), 
						input.getSUsuario())
				.anyMatch(x -> x == null || x.isEmpty());
		
		hasNullOrEmptyString = Stream
				.of(input.getSControl() )
				.anyMatch(x -> x == null ||  x <= 0);
		return hasNullOrEmptyString;
	}
	
	public boolean isSubUnidadEmpty(LuSubUnidadVO input) {
		boolean hasNullOrEmptyString = false;
		
		hasNullOrEmptyString = Stream
				.of(input.getProundCodigo(), input.getProundDescripcion(), 
						input.getSUsuario())
				.anyMatch(x -> x == null || x.isEmpty());
		
		hasNullOrEmptyString = Stream
				.of(input.getSControl() )
				.anyMatch(x -> x == null ||  x <= 0);
		return hasNullOrEmptyString;
	}
	
	
	public boolean isProductoEmpty(LuProductoVO input) {
		boolean hasNullOrEmptyString = false;
		hasNullOrEmptyString = Stream
				.of(input.getProducCodigo(), input.getProducDescripcion(),
						input.getProducDesccorta(), input.getSUsuario(), 
							input.getProducCodbarras())
				.anyMatch(x -> x == null || x.isEmpty());
		
		hasNullOrEmptyString = Stream
				.of(input.getIdUnidadMedida(), input.getProducIva(),
						input.getProducIeps(), input.getProducPzaxund(), input.getExistencia(),
							input.getStockMin(), input.getStockMax(), input.getProducFactconver1(),
								input.getProducFactconver2(), input.getProducFactconver3(), 
									input.getIdFabricante(), input.getIdMarca(), input.getIdPresentacion(),
										input.getIdSegmento(), input.getSControl(), input.getIdSubUnidadMedida())
				.anyMatch(x -> x == null ||  x.intValue() < 0);
		return hasNullOrEmptyString;
	}
	
	public boolean isUpdateProductoEmpty(LuProductoVO input) {
		boolean hasNullOrEmptyString = false;
		hasNullOrEmptyString = Stream
				.of(input.getProducCodigo(), input.getProducDescripcion(),
						input.getProducDesccorta(), input.getSUsuario(), 
							input.getProducCodbarras())
				.anyMatch(x -> x == null || x.isEmpty());
		
		hasNullOrEmptyString = Stream
				.of(input.getId(), input.getIdUnidadMedida(), input.getProducIva(),
						input.getProducIeps(), input.getProducPzaxund(), input.getExistencia(),
							input.getStockMin(), input.getStockMax(), input.getProducFactconver1(),
								input.getProducFactconver2(), input.getProducFactconver3(), 
									input.getIdFabricante(), input.getIdMarca(), input.getIdPresentacion(),
										input.getIdSegmento(), input.getSControl())
				.anyMatch(x -> x == null ||  x.intValue() < 0);
		return hasNullOrEmptyString;
	}
	
	public boolean isListPrecioEmpty(ListaPrecioVO input) {
		boolean hasNullOrEmptyString = false;
		
		hasNullOrEmptyString = Stream
				.of(input.getIdproducto(), input.getImporteDescuento(), input.getPorcentajeDescuento(),
						input.getPrecioCosto(), input.getPrecioVta(), input.getSControl())
				.anyMatch(x -> x == null ||  x.intValue() < 0);
		return hasNullOrEmptyString;
	}
	
	public boolean isImagenEmpty(LuImagenVO input, MultipartFile imagen) {
		boolean hasNullOrEmptyString = false;
		
		hasNullOrEmptyString = Stream
				.of(input.getDescriptionSort(), input.getDescriptionLong())
				.anyMatch(x -> x == null ||  x.isEmpty());
		
		hasNullOrEmptyString = Stream
					.of(input.getIdProduct())
						.anyMatch(x -> x == null || x.intValue() <= 0);
		
		hasNullOrEmptyString = Stream.of(imagen)
				.anyMatch(x -> x == null);
//		 
		return hasNullOrEmptyString;
	}
	
	public boolean isIdImagenEmpty(LuImagenVO input) {
		boolean hasNullOrEmptyString = false;
				
		hasNullOrEmptyString = Stream
					.of(input.getId())
						.anyMatch(x -> x == null || x.intValue() <= 0);

		return hasNullOrEmptyString;
	}
	
	public boolean isUserAlmacen(UserAlmacenVO input) {
		boolean hasNullOrEmptyString = false;
			
		hasNullOrEmptyString = Stream
				.of(input.getIdAlmacen(), input.getIdUser() )
				.anyMatch(x -> x == null ||  x <= 0);
		return hasNullOrEmptyString;
	}
	
	public boolean isImpuesto(ImpuestoVO input) {
		boolean hasNullOrEmptyString = false;
			
		hasNullOrEmptyString = Stream
				.of(input.getPorcentaje() )
				.anyMatch(x -> x == null ||  x.intValue() <= 0);
		
		hasNullOrEmptyString = Stream
				.of(input.getDescripcion(), input.getTipoImpuesto(), input.getClaveImpuesto(), input.getAplicacion())
				.anyMatch(x -> x == null ||  x.isEmpty());
		
		return hasNullOrEmptyString;
	}
	
	public boolean isImpuestoGpo(ImpuestoGpoVO input) {
		boolean hasNullOrEmptyString = false;
				
		hasNullOrEmptyString = Stream
				.of(input.getDescripcion(), input.getNombreGpo())
				.anyMatch(x -> x == null ||  x.isEmpty());
		
		return hasNullOrEmptyString;
	}
	
	public boolean isImpuestoGpoProd(ImpuestoGpoRelVO input) {
		boolean hasNullOrEmptyString = false;
		
		
		hasNullOrEmptyString = Stream
				.of(input.getIdImpuesto(), input.getIdImpuestoGpo(), input.getFlag() )
				.anyMatch(x -> x == null ||  x.intValue() <= 0);
		
		return hasNullOrEmptyString;
	}
	
	public boolean isImpuestoProdGpo(ImpuestoProdGpoVO input) {
		boolean hasNullOrEmptyString = false;
		
		
		hasNullOrEmptyString = Stream
				.of(input.getIdImpuestoGpoRel(), input.getIdProd() )
				.anyMatch(x -> x == null ||  x.intValue() <= 0);
		
		return hasNullOrEmptyString;
	}
}
