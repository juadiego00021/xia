package com.mx.xia.repository;

import java.util.List;

import javax.transaction.Transactional;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.mx.xia.entity.LuProductoEntity;

@Repository
@Transactional
public interface ProductoRepository extends JpaRepository<LuProductoEntity, Integer>{
	
	@Query("FROM LuProductoEntity p "
			+ "JOIN LuFabricanteEntity f ON f.id =  p.idFabricante "
			+ "JOIN LuMarcaEntity m ON m.id =  p.idMarca "
			+ "JOIN LuPresentacionEntity ps ON ps.id = p.idPresentacion "
			+ "JOIN LuSegmentoEntity s ON  s.id = p.idSegmento "
			+ "JOIN LuUnidadEntity u  ON u.id = p.idUnidadMedida "
			+ "JOIN LuSubUnidadEntity sub ON sub.id = p.idSubUnidadMedida order by p.id desc")
	List<Object[]> getWholeProducts();
	
	@Query("FROM LuProductoEntity p where p.producDesccorta like %:description%")
	List<LuProductoEntity> getAllDescription(@Param("description") String description);
	
	@Query("FROM LuProductoEntity p where p.producCodbarras like %:barcode%")
	List<LuProductoEntity> getBarcode(@Param("barcode") String barcode);
	
	@Query("FROM LuProductoEntity p where p.producCodigo like %:sku%")
	List<LuProductoEntity> getSku(@Param("sku") String sku);
	
	@Query("FROM LuProductoEntity p "
			+ "JOIN LuFabricanteEntity f ON f.id =  p.idFabricante "
			+ "JOIN LuMarcaEntity m ON m.id =  p.idMarca "
			+ "JOIN LuPresentacionEntity ps ON ps.id = p.idPresentacion "
			+ "JOIN LuSegmentoEntity s ON  s.id = p.idSegmento "
			+ "JOIN LuUnidadEntity u  ON u.id = p.idUnidadMedida "
			+ "JOIN LuSubUnidadEntity sub ON sub.id = p.idSubUnidadMedida "
			+ "WHERE p.id = :id order by p.id desc")
	Object[] getProductById(@Param("id") int id);
	
	@Query("FROM LuProductoEntity p where p.producCodbarras = :barcode ")
	LuProductoEntity getProductoByBarcode(@Param("barcode") String barcode);
	
	@Query("FROM LuProductoEntity p where p.producCodigo = :sku")
	LuProductoEntity getBySku(@Param("sku") String sku);
	
	@Query("FROM LuProductoEntity p "
			+ " JOIN AlmCargaStock a ON a.idProd = p.id"
			+ " WHERE p.producCodbarras = :barcode "
			+ " AND a.idAlm = :idAlm")
	List<LuProductoEntity> getProductoByBarcode(@Param("barcode") String barcode, @Param("idAlm") int idAlm);
	

}
