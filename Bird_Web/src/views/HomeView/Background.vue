<script setup>

</script>

<template>
    <el-row class="content-container" style="height: 120px;" align="top">
        <h1 class="content-title">
            比赛目标
        </h1>
    </el-row>
    <el-row class="content-container main-content">
        <p>
            Mobile and habitat-diverse species serve as valuable indicators of biodiversity change, as shifts in their
            assemblages and population dynamics can signal the success or failure of ecological restoration efforts.
            However, conducting traditional observer-based biodiversity surveys across large areas is both costly and
            logistically demanding.
            In contrast, passive acoustic monitoring (PAM), combined with modern machine learning techniques,
            enables conservationists to sample across broader spatial scales with greater temporal resolution,
            providing deeper insights into the relationship between restoration interventions and biodiversity.
        </p>
        <p>
            For this competition, you'll apply your machine-learning expertise to identify under-studied species based
            on their acoustic signatures.
            Specifically, you'll develop computational methods to process continuous audio data and recognize species
            from different taxonomic groups by their sounds.
            The most effective solutions will demonstrate the ability to train reliable classifiers with limited labeled
            data.
            If successful, your work will contribute to ongoing efforts to enhance biodiversity monitoring, including
            research initiatives in the lowlands of the Magdalena Valley of Colombia.
        </p>
    </el-row>
    <el-row class="content-container" style="height: 120px;" align="top">
        <h1 class="content-title">
            内容
        </h1>
    </el-row>
    <el-row class="content-container main-content">
        <p>
            Humid tropical rainforests, Earth's most biodiverse and ancient ecosystems, are vital for climate regulation
            and water resource protection. However, rainforests face severe threats. In Colombia, a megadiverse country,
            the lowlands of the Magdalena Valley are a biodiversity hotspot and home to many endangered species. Over
            70% of the Magdalena Valley lowland rainforests are replaced by vast pastures for cattle ranching, and
            illegal logging is common in forest fragment remnants. The protection of the last forest remnants and
            wetlands is an urgent need.
        </p>
        <p>
            Fundación Biodiversa Colombia (FBC) collaborates with local communities, landowners, and organizations to
            conserve, restore, and connect fragments of forests and wetlands. Established in 2012, El Silencio Natural
            Reserve protects 5,407 acres of tropical lowland forests and wetlands. Home to diverse wildlife, including
            295 birds, 34 amphibians, 69 mammals, 50 reptiles, and nearly 500 plant species, El Silencio is a model for
            regional conservation and sustainability.
        </p>
        <p>
            A significant part of the reserve, previously used for extensive livestock farming, is under an ecological
            restoration project. Through the Kaggle competition, we aim to automate detecting and classifying different
            taxonomic groups of soundscapes from El Silencio Natural Reserve, intending to provide a better
            understanding of the ecological process of the restoration projects.
        </p>
        <p>
            The broader goals for this Kaggle competition include:
        </p>
        <p>
            (1) Identify species of different taxonomic groups in the Middle Magdalena Valley of Colombia/El Silencio
            Natural Reserve in soundscape data.
        </p>
        <p>
            (2) Train machine learning models with very limited amounts of training samples for rare and endangered
            species.
        </p>
        <p>
            (3) Enhance machine learning models with unlabeled data for improving detection/classification.
        </p>
        <p>
            Thanks to your innovations, it will be easier for researchers and conservation practitioners to understand
            restoration activities' effect trends accurately. As a result, they'll be able to evaluate threats and
            adjust their conservation actions regularly and more effectively.
        </p>
        <p>
            This competition is collaboratively organized by (alphabetic order) the Chemnitz University of Technology,
            Fundación Biodiversa Colombia, Google Research, iNaturalist, Instituto Humboldt, K. Lisa Yang Center for
            Conservation Bioacoustics at the Cornell Lab of Ornithology, LifeCLEF, Red Ecoacústica Colombiana,
            University College London, and Xeno-canto.
        </p>

    </el-row>
</template>


<style scoped>
.content-container {
    width: 100%;
    max-width: 900px;
    /* 统一宽度 */
    margin: 0 auto;
    /* 居中 */
}

.content-title {
    font-size: 35px;
    margin: 0;
    text-align: left;
}

.main-content {
    font-family: "Microsoft Yahei", sans-serif;
    font-size: 17px;
    line-height: 1.6;
    color: #333;
}

.main-content p {
    text-align: justify;
    /* 两端对齐 */
    margin-bottom: 0.7em;
    /* 段落间距 */
    text-indent: 2em;
    /* 首行缩进 */
}
</style>
